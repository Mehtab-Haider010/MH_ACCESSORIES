
import React, { useEffect, useState } from 'react'
import { Link, Outlet, useLocation } from 'react-router-dom'
import { supabase } from '../utils/supabaseClient'

const AdminLayout = () => {
    const [unreadCount, setUnreadCount] = useState(0)
    const location = useLocation()

    useEffect(() => {
        const fetchUnread = async () => {
            try {
                const { count, error } = await supabase
                    .from('contact_messages')
                    .select('*', { count: 'exact', head: true })
                    .eq('status', 'New')

                if (!error) {
                    setUnreadCount(count || 0)
                }
            } catch (e) {
                console.error("Error fetching admin notifications", e)
            }
        }

        fetchUnread()
        const interval = setInterval(fetchUnread, 5000) // Poll every 5s for admins
        return () => clearInterval(interval)
    }, [location])

    return (
        <div className="flex min-h-screen bg-neutral-950 text-white pt-20">
            {/* Sidebar */}
            <aside className="w-64 bg-black/50 backdrop-blur-xl p-6 flex flex-col gap-4 border-r border-neutral-800 fixed h-full shadow-xl">
                <h2 className="text-xl font-extrabold mb-4 text-yellow-400 tracking-wide">ADMIN PANEL</h2>
                <Link to="/admin" className="p-3 font-medium hover:bg-yellow-400/10 hover:text-yellow-400 rounded-md transition-all duration-200 border border-transparent hover:border-yellow-400/20">Dashboard</Link>
                <Link to="/admin/orders" className="p-3 font-medium hover:bg-yellow-400/10 hover:text-yellow-400 rounded-md transition-all duration-200 border border-transparent hover:border-yellow-400/20">Orders</Link>
                <Link to="/admin/messages" className="p-3 font-medium hover:bg-yellow-400/10 hover:text-yellow-400 rounded-md transition-all duration-200 border border-transparent hover:border-yellow-400/20 flex justify-between items-center group">
                    <span>Messages</span>
                    {unreadCount > 0 && (
                        <div className="relative group-hover:text-yellow-300">
                            <span className="text-yellow-400 animate-pulse">
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
                                    <path fillRule="evenodd" d="M5.25 9a6.75 6.75 0 0113.5 0v.75c0 2.123.8 4.057 2.118 5.52a.75.75 0 01-.297 1.206c-1.544.57-3.16.99-4.831 1.243a3.75 3.75 0 11-7.48 0 24.585 24.585 0 01-4.831-1.244.75.75 0 01-.298-1.205A8.217 8.217 0 005.25 9.75V9zm4.502 8.9a2.25 2.25 0 104.496 0 25.057 25.057 0 01-4.496 0z" clipRule="evenodd" />
                                </svg>
                            </span>
                            <span className="absolute -top-1 -right-1 bg-red-600 text-white text-[10px] font-bold px-1 rounded-full min-w-[16px] h-[16px] flex items-center justify-center border border-black shadow-sm">
                                {unreadCount}
                            </span>
                        </div>
                    )}
                </Link>
                <Link to="/admin/add-product" className="p-3 font-medium hover:bg-yellow-400/10 hover:text-yellow-400 rounded-md transition-all duration-200 border border-transparent hover:border-yellow-400/20">Add Product</Link>
                <div className="mt-auto pt-6 border-t border-neutral-800">
                    <Link to="/" className="flex items-center gap-2 p-2 hover:text-yellow-400 transition-colors text-sm text-neutral-400">
                        <span>←</span> Back to Website
                    </Link>
                </div>
            </aside>

            {/* Main Content */}
            <div className="flex-1 ml-64 p-8">
                <Outlet />
            </div>
        </div>
    )
}

export default AdminLayout
