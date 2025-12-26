
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../utils/supabaseClient'

export default function AdminOrders() {
    const [orders, setOrders] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        fetchOrders()
    }, [])

    const fetchOrders = async () => {
        try {
            setLoading(true)
            const { data, error } = await supabase
                .from('orders')
                .select('*')
                .order('created_at', { ascending: false })

            if (error) throw error
            setOrders(data || [])
        } catch (error) {
            console.error('Error fetching orders:', error)
        } finally {
            setLoading(false)
        }
    }

    if (loading) return <div className="p-8 text-center text-neutral-400">Loading orders...</div>

    return (
        <div>
            <h1 className="text-3xl font-bold mb-8">Orders</h1>

            <div className="overflow-x-auto bg-neutral-800 rounded-lg shadow">
                <table className="w-full text-left">
                    <thead className="bg-neutral-700 text-neutral-300">
                        <tr>
                            <th className="p-4">Order ID</th>
                            <th className="p-4">Date</th>
                            <th className="p-4">Customer</th>
                            <th className="p-4">Total</th>
                            <th className="p-4">Status</th>
                            <th className="p-4">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {orders.length === 0 ? (
                            <tr>
                                <td colSpan="6" className="p-8 text-center text-neutral-400">No orders found yet.</td>
                            </tr>
                        ) : (
                            orders.map(order => (
                                <tr key={order.id} className="border-b border-neutral-700 hover:bg-neutral-750">
                                    <td className="p-4 font-mono text-sm">#{order.id}</td>
                                    <td className="p-4 text-sm text-neutral-400">
                                        {new Date(order.created_at).toLocaleDateString()}
                                    </td>
                                    <td className="p-4 font-medium">{order.customer_name}</td>
                                    <td className="p-4">PKR {order.total_amount}</td>
                                    <td className="p-4">
                                        <span className={`px-2 py-1 rounded text-xs font-semibold ${order.status === 'Pending' ? 'bg-yellow-900/50 text-yellow-500' :
                                            order.status === 'Completed' ? 'bg-green-900/50 text-green-500' :
                                                'bg-red-900/50 text-red-500'
                                            }`}>
                                            {order.status}
                                        </span>
                                    </td>
                                    <td className="p-4">
                                        <Link to={`/admin/orders/${order.id}`} className="text-yellow-400 hover:text-yellow-300 text-sm font-medium underline-offset-4 hover:underline">View Details</Link>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    )
}
