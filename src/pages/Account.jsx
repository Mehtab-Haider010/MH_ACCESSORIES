import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { supabase } from '../utils/supabaseClient'
import { formatCurrency } from '../utils/currency'

export default function Account() {
    const { user, signOut, loading: authLoading } = useAuth()
    const navigate = useNavigate()
    const [orders, setOrders] = useState([])
    const [messages, setMessages] = useState([]) // [NEW] Messages state
    const [ordersLoading, setOrdersLoading] = useState(true)
    const [activeTab, setActiveTab] = useState('orders') // 'orders' | 'messages'
    // [NEW] Track read messages to handle badge
    const [readMsgIds, setReadMsgIds] = useState(() => {
        try {
            return JSON.parse(localStorage.getItem('readMsgIds') || '[]')
        } catch {
            return []
        }
    })

    // [NEW] Effect to mark messages as read when tab is opened
    useEffect(() => {
        if (activeTab === 'messages' && messages.length > 0) {
            const repliedIds = messages.filter(m => m.status === 'Replied').map(m => m.id)
            const newIds = repliedIds.filter(id => !readMsgIds.includes(id))

            if (newIds.length > 0) {
                const updated = [...readMsgIds, ...newIds]
                setReadMsgIds(updated)
                localStorage.setItem('readMsgIds', JSON.stringify(updated))
            }
        }
    }, [activeTab, messages, readMsgIds])

    useEffect(() => {
        // Wait for auth to finish loading before deciding to redirect
        if (authLoading) return

        if (!user) {
            // Redirect will happen, but we can log it
            navigate('/auth')
            return
        }

        const fetchData = async () => {
            try {
                setOrdersLoading(true)

                // 1. Fetch Orders
                const { data: ordersData, error: ordersError } = await supabase
                    .from('orders')
                    .select(`*, order_items (*, product_id)`)
                    .eq('customer_email', user.email)
                    .order('created_at', { ascending: false })

                if (ordersError) throw ordersError
                setOrders(ordersData || [])

                // 2. Fetch Messages
                const { data: msgsData, error: msgsError } = await supabase
                    .from('contact_messages')
                    .select('*')
                    .eq('email', user.email)
                    .order('created_at', { ascending: false })

                if (msgsError) throw msgsError
                setMessages(msgsData || [])

            } catch (error) {
                console.error('Error fetching data:', error)
            } finally {
                setOrdersLoading(false)
            }
        }

        if (user?.email) {
            fetchData()
        }
    }, [user, authLoading, navigate])

    const handleLogout = async () => {
        await signOut()
        navigate('/')
    }

    // Show loading state while checking authentication
    if (authLoading) {
        return <div className="min-h-[70vh] flex items-center justify-center bg-neutral-950 text-neutral-400">Loading account...</div>
    }

    // Explicit redirect state
    if (!user) {
        return <div className="min-h-[70vh] flex items-center justify-center bg-neutral-950 text-neutral-400">Redirecting to login...</div>
    }

    // Safe access to user properties
    const emailInitial = user.email && user.email.length > 0 ? user.email[0].toUpperCase() : '?'
    const userEmail = user.email || 'No Email'

    // Calculate unread count
    const unreadCount = messages.filter(m => m.status === 'Replied' && !readMsgIds.includes(m.id)).length

    return (
        <div className="min-h-[70vh] py-10 sm:py-16 bg-neutral-950 text-neutral-100">
            <div className="max-w-6xl mx-auto px-4 sm:px-6">
                <div className="flex flex-col md:flex-row gap-8 items-start">

                    {/* Sidebar */}
                    <div className="w-full md:w-64 flex-shrink-0">
                        <div className="rounded-2xl border border-yellow-400/20 bg-neutral-900 p-6 sticky top-24 shadow-soft">
                            <div className="flex flex-col items-center">
                                <div className="h-20 w-20 rounded-full bg-neutral-950 border-2 border-yellow-400 flex items-center justify-center text-3xl font-bold text-yellow-400 shadow-inner">
                                    {emailInitial}
                                </div>
                                <h2 className="mt-4 font-bold text-lg text-center truncate w-full text-white" title={userEmail}>{userEmail}</h2>
                                <div className="mt-1 text-sm text-yellow-400/80 font-medium">Member</div>

                                <div className="mt-8 w-full space-y-2">
                                    <button
                                        onClick={() => setActiveTab('orders')}
                                        className={`w-full text-left px-4 py-2 rounded-md font-medium transition-colors ${activeTab === 'orders' ? 'bg-yellow-400 text-neutral-950' : 'text-neutral-400 hover:text-white hover:bg-neutral-800'}`}
                                    >
                                        My Orders
                                    </button>
                                    <button
                                        onClick={() => setActiveTab('messages')}
                                        className={`w-full text-left px-4 py-2 rounded-md font-medium transition-colors flex justify-between items-center ${activeTab === 'messages' ? 'bg-yellow-400 text-neutral-950' : 'text-neutral-400 hover:text-white hover:bg-neutral-800'}`}
                                    >
                                        Notifications
                                        {unreadCount > 0 && (
                                            <div className="text-yellow-400 animate-pulse relative">
                                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
                                                    <path fillRule="evenodd" d="M5.25 9a6.75 6.75 0 0113.5 0v.75c0 2.123.8 4.057 2.118 5.52a.75.75 0 01-.297 1.206c-1.544.57-3.16.99-4.831 1.243a3.75 3.75 0 11-7.48 0 24.585 24.585 0 01-4.831-1.244.75.75 0 01-.298-1.205A8.217 8.217 0 005.25 9.75V9zm4.502 8.9a2.25 2.25 0 104.496 0 25.057 25.057 0 01-4.496 0z" clipRule="evenodd" />
                                                </svg>
                                                <span className="absolute -top-1 -right-1 bg-red-600 text-white text-[10px] font-bold px-1 rounded-full min-w-[16px] h-[16px] flex items-center justify-center border border-black shadow-sm">
                                                    {unreadCount}
                                                </span>
                                            </div>
                                        )}
                                    </button>
                                </div>

                                <button
                                    onClick={handleLogout}
                                    className="mt-6 w-full rounded-md border border-neutral-700 bg-neutral-800 px-4 py-2 text-sm font-semibold text-neutral-300 hover:bg-neutral-700 hover:text-white transition-colors duration-200"
                                >
                                    Sign Out
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Main Content */}
                    <div className="flex-1 min-w-0">
                        <h1 className="text-3xl font-extrabold mb-8 text-white">
                            <span className="text-yellow-400">{activeTab === 'orders' ? 'Your' : 'My'}</span> {activeTab === 'orders' ? 'Orders' : 'Notifications'}
                        </h1>

                        {ordersLoading ? (
                            <div className="text-neutral-400 animate-pulse">Loading data...</div>
                        ) : activeTab === 'orders' ? (
                            orders.length === 0 ? (
                                <div className="rounded-2xl border border-neutral-800 bg-neutral-900 p-8 text-center text-neutral-400">
                                    You haven't placed any orders yet.
                                </div>
                            ) : (
                                <div className="space-y-6">
                                    {orders.map(order => (
                                        <div key={order.id} className="rounded-2xl border border-neutral-800 bg-neutral-900 overflow-hidden hover:border-yellow-400/30 transition-colors duration-300">
                                            <div className="border-b border-neutral-800 bg-neutral-950/50 p-4 sm:p-6 flex flex-wrap gap-4 items-center justify-between">
                                                <div className="flex gap-6 text-sm text-neutral-300">
                                                    <div>
                                                        <div className="text-neutral-500 text-xs uppercase tracking-wider font-semibold">Order Placed</div>
                                                        <div className="font-medium mt-1 text-white">{new Date(order.created_at).toLocaleDateString()}</div>
                                                    </div>
                                                    <div>
                                                        <div className="text-neutral-500 text-xs uppercase tracking-wider font-semibold">Total</div>
                                                        <div className="font-medium mt-1 text-yellow-400">{formatCurrency(order.total_amount || 0)}</div>
                                                    </div>
                                                </div>
                                                <div className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide ${order.status === 'Pending' ? 'bg-yellow-900/30 text-yellow-500 border border-yellow-500/20' :
                                                    order.status === 'Completed' ? 'bg-green-900/30 text-green-500 border border-green-500/20' :
                                                        'bg-red-900/30 text-red-500 border border-red-500/20'
                                                    }`}>
                                                    {order.status}
                                                </div>
                                            </div>
                                            <div className="p-4 sm:p-6 space-y-4">
                                                {order.order_items?.map((item, idx) => (
                                                    <div key={idx} className="flex gap-4">
                                                        <div className="h-16 w-16 bg-neutral-950 border border-neutral-800 rounded flex items-center justify-center font-bold text-neutral-700">
                                                            {item.product_name?.[0]}
                                                        </div>
                                                        <div>
                                                            <div className="font-semibold text-neutral-200">{item.product_name}</div>
                                                            <div className="text-sm text-neutral-400">Qty: {item.quantity}</div>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )
                        ) : (
                            /* MESSAGES TAB CONTENT */
                            messages.length === 0 ? (
                                <div className="rounded-2xl border border-neutral-800 bg-neutral-900 p-12 text-center">
                                    <div className="bg-neutral-800 h-16 w-16 rounded-full flex items-center justify-center mx-auto mb-4">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-neutral-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                                        </svg>
                                    </div>
                                    <h3 className="text-lg font-medium text-white">No notifications yet</h3>
                                    <p className="text-neutral-400 mt-1">Messages you send to us will appear here.</p>
                                </div>
                            ) : (
                                <div className="space-y-6">
                                    {messages.map(msg => (
                                        <div key={msg.id} className="group rounded-2xl border border-neutral-800 bg-neutral-900 overflow-hidden hover:border-yellow-400/30 transition-all duration-300 shadow-lg shadow-black/20">
                                            {/* Header */}
                                            <div className="border-b border-neutral-800 bg-neutral-950/30 p-4 sm:p-5 flex justify-between items-center">
                                                <div className="flex items-center gap-3">
                                                    <div className={`h-2 w-2 rounded-full ${msg.status === 'Replied' ? 'bg-green-500' : 'bg-yellow-500 animate-pulse'}`}></div>
                                                    <div className="text-sm font-medium text-neutral-400">
                                                        Sent on <span className="text-neutral-200">{new Date(msg.created_at).toLocaleDateString()}</span>
                                                    </div>
                                                </div>
                                                <div className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 ${msg.status === 'Replied' ? 'bg-green-500/10 text-green-400 border border-green-500/20' : 'bg-yellow-500/10 text-yellow-400 border border-yellow-500/20'
                                                    }`}>
                                                    {msg.status === 'Replied' ? (
                                                        <>
                                                            <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                                                            Resolved
                                                        </>
                                                    ) : 'Pending Response'}
                                                </div>
                                            </div>

                                            {/* Body */}
                                            <div className="p-5 sm:p-6 grid gap-6">
                                                {/* User Query */}
                                                <div>
                                                    <div className="flex items-center gap-2 mb-2">
                                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-neutral-500" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" /></svg>
                                                        <span className="text-xs font-bold uppercase tracking-widest text-neutral-500">Your Inquiry</span>
                                                    </div>
                                                    <div className="bg-neutral-950/50 rounded-lg p-4 text-neutral-200 leading-relaxed border border-neutral-800/50">
                                                        "{msg.message}"
                                                    </div>
                                                </div>

                                                {msg.admin_reply && (
                                                    <div className="relative">
                                                        <div className="absolute -left-6 top-0 bottom-0 w-1 bg-yellow-400 rounded-r-full"></div>
                                                        <div className="flex items-center gap-2 mb-3">
                                                            <div className="bg-yellow-400/10 p-1 rounded">
                                                                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-yellow-400" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v2H7a1 1 0 100 2h2v2a1 1 0 102 0v-2h2a1 1 0 100-2h-2V7z" clipRule="evenodd" /></svg>
                                                            </div>
                                                            <span className="text-sm font-bold text-yellow-400 uppercase tracking-wide">Solution to your Concern</span>
                                                        </div>
                                                        <div className="text-white text-lg leading-relaxed pl-1">
                                                            {msg.admin_reply}
                                                        </div>
                                                        <div className="mt-4 flex items-center gap-2 text-xs text-neutral-500">
                                                            <div className="h-px bg-neutral-800 flex-1"></div>
                                                            <span>MH Accessories Support Team</span>
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )
                        )}
                    </div>

                </div>
            </div>
        </div>
    )
}
