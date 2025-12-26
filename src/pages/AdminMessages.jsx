import { useState, useEffect } from 'react'
import { supabase } from '../utils/supabaseClient'

export default function AdminMessages() {
    const [messages, setMessages] = useState([])
    const [loading, setLoading] = useState(true)
    const [replyOpen, setReplyOpen] = useState(null) // ID of message being replied to
    const [replyText, setReplyText] = useState('')

    useEffect(() => {
        fetchMessages()
    }, [])

    const fetchMessages = async () => {
        try {
            setLoading(true)
            const { data, error } = await supabase
                .from('contact_messages')
                .select('*')
                .order('created_at', { ascending: false })

            if (error) throw error
            setMessages(data || [])
        } catch (error) {
            console.error('Error fetching messages:', error)
        } finally {
            setLoading(false)
        }
    }

    const handleReply = async (msg) => {
        if (!replyText.trim()) return

        try {
            // 1. Update database status
            const { error } = await supabase
                .from('contact_messages')
                .update({
                    status: 'Replied',
                    admin_reply: replyText
                })
                .eq('id', msg.id)

            if (error) throw error

            // 2. Open email client - REMOVED per user request
            /*
            const subject = `Re: ${msg.subject || 'Your Inquiry'}`
            const body = `Dear ${msg.name},\n\n${replyText}\n\nBest regards,\nMH Accessories Team`
            const mailto = `mailto:${msg.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
            window.location.href = mailto
            */

            // 3. Update UI
            setMessages(prev => prev.map(m => m.id === msg.id ? { ...m, status: 'Replied', admin_reply: replyText } : m))
            setReplyOpen(null)
            setReplyText('')

        } catch (error) {
            console.error('Error sending reply:', error)
            alert('Failed to update status.')
        }
    }

    if (loading) return <div className="p-8 text-center text-neutral-400">Loading messages...</div>

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold">Customer Inquiries</h1>
                <p className="text-neutral-400">View and respond to messages from the contact form.</p>
            </div>

            <div className="rounded-xl border border-neutral-800 bg-neutral-900 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-neutral-950 text-neutral-400 uppercase tracking-wider">
                            <tr>
                                <th className="px-6 py-4 font-semibold">Date</th>
                                <th className="px-6 py-4 font-semibold">User</th>
                                <th className="px-6 py-4 font-semibold">Subject</th>
                                <th className="px-6 py-4 font-semibold">Status</th>
                                <th className="px-6 py-4 font-semibold text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-neutral-800">
                            {messages.length === 0 ? (
                                <tr>
                                    <td colSpan="5" className="px-6 py-8 text-center text-neutral-500">
                                        No messages found.
                                    </td>
                                </tr>
                            ) : (
                                messages.map((msg) => (
                                    <tr key={msg.id} className="hover:bg-neutral-800/50 transition-colors">
                                        <td className="px-6 py-4 text-neutral-400 whitespace-nowrap">
                                            {new Date(msg.created_at).toLocaleDateString()}
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="font-medium text-neutral-200">{msg.name}</div>
                                            <div className="text-neutral-500 text-xs">{msg.email}</div>
                                        </td>
                                        <td className="px-6 py-4 text-neutral-300 max-w-xs truncate">
                                            {msg.subject || '(No Subject)'}
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${msg.status === 'New'
                                                ? 'bg-blue-500/10 text-blue-400'
                                                : msg.status === 'Replied'
                                                    ? 'bg-green-500/10 text-green-400'
                                                    : 'bg-neutral-500/10 text-neutral-400'
                                                }`}>
                                                {msg.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <button
                                                onClick={() => setReplyOpen(replyOpen === msg.id ? null : msg.id)}
                                                className="text-yellow-400 hover:text-yellow-300 font-medium text-sm"
                                            >
                                                {msg.status === 'Replied' ? 'View Details' : 'Reply'}
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Reply / Details Modal (Inline expansion for simplicity) */}
            {replyOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
                    <div className="w-full max-w-2xl bg-neutral-900 border border-neutral-800 rounded-xl shadow-2xl overflow-hidden">
                        {messages.filter(m => m.id === replyOpen).map(msg => (
                            <div key={msg.id}>
                                <div className="px-6 py-4 border-b border-neutral-800 flex justify-between items-center">
                                    <h3 className="text-lg font-bold">Message Details</h3>
                                    <button onClick={() => setReplyOpen(null)} className="text-neutral-400 hover:text-white">✕</button>
                                </div>

                                <div className="p-6 space-y-6 max-h-[70vh] overflow-y-auto">
                                    <div className="grid grid-cols-2 gap-4 text-sm">
                                        <div>
                                            <div className="text-neutral-500 mb-1">From</div>
                                            <div className="text-neutral-200">{msg.name} &lt;{msg.email}&gt;</div>
                                        </div>
                                        <div>
                                            <div className="text-neutral-500 mb-1">Date</div>
                                            <div className="text-neutral-200">{new Date(msg.created_at).toLocaleString()}</div>
                                        </div>
                                    </div>

                                    <div className="bg-neutral-950 p-4 rounded-lg border border-neutral-800">
                                        <div className="text-neutral-500 text-sm mb-2">Subject: {msg.subject}</div>
                                        <p className="text-neutral-300 whitespace-pre-wrap">{msg.message}</p>
                                    </div>

                                    {msg.status === 'Replied' ? (
                                        <div className="bg-green-900/10 border border-green-500/20 p-4 rounded-lg">
                                            <div className="text-green-400 font-medium mb-2">Replied Advice:</div>
                                            <p className="text-green-100/80 whitespace-pre-wrap text-sm">{msg.admin_reply}</p>
                                        </div>
                                    ) : (
                                        <div>
                                            <label className="block text-sm font-medium text-neutral-300 mb-2">Your Advice / Reply</label>
                                            <textarea
                                                value={replyText}
                                                onChange={(e) => setReplyText(e.target.value)}
                                                placeholder="Type your advice here..."
                                                rows="5"
                                                className="w-full bg-neutral-950 border border-neutral-700 rounded-lg p-3 text-neutral-200 focus:ring-2 focus:ring-yellow-400 focus:outline-none"
                                            ></textarea>
                                            <p className="mt-2 text-xs text-neutral-500">
                                                Clicking "Send Advice" will open your email client with this text pre-filled and update the status to "Replied".
                                            </p>
                                        </div>
                                    )}
                                </div>

                                <div className="px-6 py-4 bg-neutral-950 border-t border-neutral-800 flex justify-end gap-3">
                                    <button
                                        onClick={() => setReplyOpen(null)}
                                        className="px-4 py-2 rounded-lg text-neutral-300 hover:bg-neutral-800 transition"
                                    >
                                        Close
                                    </button>
                                    {msg.status !== 'Replied' && (
                                        <button
                                            onClick={() => handleReply(msg)}
                                            disabled={!replyText.trim()}
                                            className="px-4 py-2 rounded-lg bg-yellow-400 text-neutral-950 font-semibold hover:bg-yellow-300 transition disabled:opacity-50 disabled:cursor-not-allowed"
                                        >
                                            Send Advice
                                        </button>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    )
}
