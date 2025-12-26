
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../utils/supabaseClient'

const AdminDashboard = () => {
    const [products, setProducts] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        fetchProducts()
    }, [])

    const fetchProducts = async () => {
        try {
            setLoading(true)
            const { data, error } = await supabase
                .from('products') // Assuming table name is 'products'
                .select('*')
                .order('created_at', { ascending: false })

            if (error) {
                throw error
            }
            setProducts(data || [])
        } catch (error) {
            console.error('Error fetching products:', error.message)
        } finally {
            setLoading(false)
        }
    }

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this product?')) return

        try {
            const { error } = await supabase
                .from('products')
                .delete()
                .eq('id', id)

            if (error) throw error

            setProducts(products.filter(product => product.id !== id))
        } catch (error) {
            alert('Error deleting product: ' + error.message)
        }
    }


    if (loading) return <div className="text-center p-10">Loading products...</div>

    return (
        <div>
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold">Product Management</h1>
                <Link to="/admin/add-product" className="bg-yellow-400 hover:bg-yellow-300 text-black font-bold px-4 py-2 rounded shadow-lg shadow-yellow-400/20 transition-all">
                    + Add New Product
                </Link>
            </div>

            <div className="overflow-x-auto bg-neutral-800 rounded-lg shadow">
                <table className="w-full text-left">
                    <thead className="bg-neutral-700 text-neutral-300">
                        <tr>
                            <th className="p-4">Image</th>
                            <th className="p-4">Name</th>
                            <th className="p-4">Price</th>
                            <th className="p-4">Category</th>
                            <th className="p-4">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {products.length === 0 ? (
                            <tr>
                                <td colSpan="5" className="p-8 text-center text-neutral-400">No products found. Add one to get started!</td>
                            </tr>
                        ) : (
                            products.map((product) => (
                                <tr key={product.id} className="border-b border-neutral-700 hover:bg-neutral-750">
                                    <td className="p-4">
                                        <img src={product.image} alt={product.name} className="w-12 h-12 object-cover rounded" />
                                    </td>
                                    <td className="p-4 font-medium">{product.name}</td>
                                    <td className="p-4">PKR {product.price}</td>
                                    <td className="p-4">{product.category}</td>
                                    <td className="p-4 flex gap-2">
                                        <Link to={`/admin/edit-product/${product.id}`} className="text-blue-400 hover:text-blue-300">Edit</Link>
                                        <button onClick={() => handleDelete(product.id)} className="text-red-400 hover:text-red-300">Delete</button>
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

export default AdminDashboard
