
import React, { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { supabase } from '../utils/supabaseClient'

const AdminProductForm = () => {
    const { id } = useParams()
    const navigate = useNavigate()
    const isEditMode = !!id

    const [loading, setLoading] = useState(false)
    const [uploading, setUploading] = useState(false)
    const [formData, setFormData] = useState({
        name: '',
        price: '',
        image: '',
        description: '',
        category: ''
    })

    const handleImageUpload = async (event) => {
        try {
            setUploading(true)
            if (!event.target.files || event.target.files.length === 0) {
                throw new Error('You must select an image to upload.')
            }

            const file = event.target.files[0]
            const fileExt = file.name.split('.').pop()
            const fileName = `${Math.random()}.${fileExt}`
            const filePath = `${fileName}`

            const { error: uploadError } = await supabase.storage
                .from('products')
                .upload(filePath, file)

            if (uploadError) {
                throw uploadError
            }

            const { data } = supabase.storage.from('products').getPublicUrl(filePath)

            setFormData(prev => ({ ...prev, image: data.publicUrl }))
        } catch (error) {
            alert('Error uploading image: ' + error.message)
        } finally {
            setUploading(false)
        }
    }

    useEffect(() => {
        if (isEditMode) {
            fetchProduct()
        }
    }, [id])

    const fetchProduct = async () => {
        try {
            setLoading(true)
            const { data, error } = await supabase
                .from('products')
                .select('*')
                .eq('id', id)
                .single()

            if (error) throw error
            if (data) {
                setFormData({
                    name: data.name,
                    price: data.price,
                    image: data.image,
                    description: data.description,
                    category: data.category
                })
            }
        } catch (error) {
            console.error('Error fetching product:', error.message)
            alert('Error fetching product details')
        } finally {
            setLoading(false)
        }
    }

    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData(prev => ({ ...prev, [name]: value }))
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setLoading(true)

        try {
            const productData = {
                name: formData.name,
                price: parseFloat(formData.price),
                image: formData.image,
                description: formData.description,
                category: formData.category
            }

            let error
            if (isEditMode) {
                const { error: updateError } = await supabase
                    .from('products')
                    .update(productData)
                    .eq('id', id)
                error = updateError
            } else {
                const { error: insertError } = await supabase
                    .from('products')
                    .insert([productData])
                error = insertError
            }

            if (error) throw error

            navigate('/admin')
        } catch (error) {
            console.error('Error saving product:', error.message)
            alert('Error saving product: ' + error.message)
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="max-w-2xl mx-auto">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold">{isEditMode ? 'Edit Product' : 'Add New Product'}</h1>
                <Link to="/admin" className="text-neutral-400 hover:text-white">Cancel</Link>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6 bg-neutral-800 p-8 rounded-lg shadow-lg">
                <div>
                    <label className="block text-sm font-medium text-neutral-300 mb-2">Product Name</label>
                    <input
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full bg-neutral-900 border border-neutral-700 rounded p-3 text-white focus:outline-none focus:border-yellow-400 focus:ring-1 focus:ring-yellow-400/50"
                        placeholder="e.g. Wireless Headphones"
                    />
                </div>

                <div className="grid grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-neutral-300 mb-2">Price (PKR)</label>
                        <input
                            type="number"
                            name="price"
                            required
                            step="0.01"
                            value={formData.price}
                            onChange={handleChange}
                            className="w-full bg-neutral-900 border border-neutral-700 rounded p-3 text-white focus:outline-none focus:border-purple-500"
                            placeholder="0.00"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-neutral-300 mb-2">Category</label>
                        <select
                            name="category"
                            required
                            value={formData.category}
                            onChange={handleChange}
                            className="w-full bg-neutral-900 border border-neutral-700 rounded p-3 text-white focus:outline-none focus:border-yellow-400 focus:ring-1 focus:ring-yellow-400/50 appearance-none"
                        >
                            <option value="">Select Category</option>
                            <option value="Cameras">Cameras</option>
                            <option value="Lenses">Lenses</option>
                            <option value="Accessories">Accessories</option>
                            <option value="Parts">Parts</option>
                        </select>
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium text-neutral-300 mb-2">Product Image</label>
                    <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageUpload}
                        disabled={uploading}
                        className="w-full bg-neutral-900 border border-neutral-700 rounded p-3 text-white focus:outline-none focus:border-yellow-400 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-yellow-400 file:text-neutral-900 hover:file:bg-yellow-300"
                    />
                    {uploading && <p className="text-sm text-yellow-400 mt-2 animate-pulse">Uploading...</p>}

                    {formData.image && (
                        <div className="mt-2">
                            <p className="text-xs text-neutral-500 mb-1">Preview:</p>
                            <img src={formData.image} alt="Preview" className="h-20 w-20 object-cover rounded border border-neutral-700" />
                        </div>
                    )}
                </div>

                <div>
                    <label className="block text-sm font-medium text-neutral-300 mb-2">Description</label>
                    <textarea
                        name="description"
                        rows="4"
                        value={formData.description}
                        onChange={handleChange}
                        className="w-full bg-neutral-900 border border-neutral-700 rounded p-3 text-white focus:outline-none focus:border-purple-500"
                        placeholder="Product description..."
                    ></textarea>
                </div>

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-yellow-400 hover:bg-yellow-300 text-black font-bold py-3 rounded transition disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-yellow-400/20 hover:shadow-yellow-400/40"
                >
                    {loading ? 'Saving...' : (isEditMode ? 'Update Product' : 'Create Product')}
                </button>
            </form>
        </div>
    )
}

export default AdminProductForm
