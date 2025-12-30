
import React, { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { supabase } from '../utils/supabaseClient'

export default function AdminOrderDetails() {
    const { id } = useParams()
    const [order, setOrder] = useState(null)
    const [items, setItems] = useState([])
    const [loading, setLoading] = useState(true)





    
    useEffect(() => {
        fetchOrderDetails()
    }, [id])

    const fetchOrderDetails = async () => {
        try {
            setLoading(true)

            // Fetch Order Info
            const { data: orderData, error: orderError } = await supabase
                .from('orders')
                .select('*')
                .eq('id', id)
                .single()

            if (orderError) throw orderError
            setOrder(orderData)

            // Fetch Order Items
            const { data: itemsData, error: itemsError } = await supabase
                .from('order_items')
                .select('*')
                .eq('order_id', id)

            if (itemsError) throw itemsError
            setItems(itemsData || [])

        } catch (error) {
            console.error('Error fetching order details:', error)
        } finally {
            setLoading(false)
        }
    }

    if (loading) return <div className="p-8 text-center">Loading details...</div>
    if (!order) return <div className="p-8 text-center text-red-500">Order not found.</div>

    return (
        <div className="max-w-4xl">
            <div className="flex items-center gap-4 mb-8">
                <Link to="/admin/orders" className="text-neutral-400 hover:text-white">← Back to Orders</Link>
                <h1 className="text-3xl font-bold">Order #{order.id}</h1>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Customer Info */}
                <div className="bg-neutral-800 p-6 rounded-lg">
                    <h2 className="text-xl font-bold mb-4 text-yellow-400">Customer Details</h2>
                    <div className="space-y-2 text-neutral-300">
                        <p><span className="text-neutral-500">Name:</span> {order.customer_name}</p>
                        <p><span className="text-neutral-500">Email:</span> {order.customer_email}</p>
                        <p><span className="text-neutral-500">Phone:</span> {order.customer_phone}</p>
                        <div className="mt-4 pt-4 border-t border-neutral-700">
                            <p className="font-semibold text-white mb-2">Shipping Address</p>
                            <p>{order.address}</p>
                            <p>{order.city}, {order.province}</p>
                            <p>{order.postal_code}</p>
                        </div>
                    </div>
                </div>

                {/* Order Info */}
                <div className="bg-neutral-800 p-6 rounded-lg">
                    <h2 className="text-xl font-bold mb-4 text-yellow-400">Order Summary</h2>
                    <div className="space-y-4">
                        <div className="flex justify-between items-center py-2 border-b border-neutral-700">
                            <span className="text-neutral-400">Status</span>
                            <span className="bg-yellow-900/50 text-yellow-500 px-3 py-1 rounded text-sm font-bold">{order.status}</span>
                        </div>
                        <div className="flex justify-between items-center py-2 border-b border-neutral-700">
                            <span className="text-neutral-400">Date Placed</span>
                            <span>{new Date(order.created_at).toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between items-center py-2 text-xl font-bold text-white">
                            <span>Total Amount</span>
                            <span>PKR {order.total_amount}</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Items List */}
            <h3 className="text-2xl font-bold mt-12 mb-6">Ordered Items</h3>
            <div className="bg-neutral-800 rounded-lg overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-neutral-700 text-neutral-300">
                        <tr>
                            <th className="p-4">Product ID</th>
                            <th className="p-4">Product Name</th>
                            <th className="p-4">Price</th>
                            <th className="p-4">Quantity</th>
                            <th className="p-4">Subtotal</th>
                        </tr>
                    </thead>
                    <tbody>
                        {items.map(item => (
                            <tr key={item.id} className="border-b border-neutral-700 last:border-0 hover:bg-neutral-750">
                                <td className="p-4 text-neutral-400">#{item.product_id}</td>
                                <td className="p-4 font-medium">{item.product_name}</td>
                                <td className="p-4">PKR {item.price}</td>
                                <td className="p-4">x{item.quantity}</td>
                                <td className="p-4 font-bold">PKR {item.price * item.quantity}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}
