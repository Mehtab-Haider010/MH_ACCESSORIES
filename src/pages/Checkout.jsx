import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'
import { formatCurrency } from '../utils/currency.js'
import ProductImage from '../components/ProductImage.jsx'
import { supabase } from '../utils/supabaseClient'

export default function Checkout() {
  const nav = useNavigate()
  const { items, subtotal, clear } = useCart()
  const [shipping, setShipping] = useState('standard')
  const [data, setData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    province: '',
    postal: '',
  })

  const shippingCost = shipping === 'express' ? 1000 : 500
  const TAX_RATE = 0
  const tax = useMemo(() => Math.round(subtotal * TAX_RATE), [subtotal])
  const total = useMemo(() => subtotal + shippingCost + tax, [subtotal, shippingCost, tax])

  const disabled = !data.name || !data.email || !data.phone || !data.address || !data.city || !data.province || !data.postal || items.length === 0



  const placeOrder = async (e) => {
    e.preventDefault()

    try {
      // 1. Create Order
      const { data: orderData, error: orderError } = await supabase
        .from('orders')
        .insert([{
          customer_name: data.name,
          customer_email: data.email,
          customer_phone: data.phone,
          address: data.address,
          city: data.city,
          province: data.province,
          postal_code: data.postal,
          total_amount: total,
          status: 'Pending'
        }])
        .select()
        .single()

      if (orderError) throw orderError

      // 2. Create Order Items
      const orderItems = items.map(item => ({
        order_id: orderData.id,
        product_id: item.id,
        product_name: item.name,
        quantity: item.qty,
        price: item.price
      }))

      const { error: itemsError } = await supabase
        .from('order_items')
        .insert(orderItems)

      if (itemsError) throw itemsError

      clear()
      nav('/checkout/success')
    } catch (error) {
      console.error('Error placing order:', error)
      alert('Failed to place order: ' + error.message)
    }
  }

  if (items.length === 0) {
    return (
      <div className="py-12">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="rounded-2xl border border-neutral-800 bg-neutral-900 p-8 text-center">
            <div className="text-neutral-300">Your cart is empty.</div>
            <Link to="/products" className="mt-4 inline-flex items-center rounded-md bg-yellow-400 text-black px-5 py-3 font-semibold">Continue shopping</Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="py-10 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl sm:text-4xl font-extrabold">Checkout</h1>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
          <form onSubmit={placeOrder} className="lg:col-span-2 space-y-6">
            <div className="rounded-2xl border border-neutral-800 bg-neutral-900 p-6">
              <h2 className="text-xl font-bold">Contact</h2>
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-neutral-300">Full Name</label>
                  <input value={data.name} onChange={e => setData(d => ({ ...d, name: e.target.value }))} type="text" required className="mt-1 w-full rounded-md bg-neutral-950 border border-neutral-800 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400/40" />
                </div>
                <div>
                  <label className="block text-sm text-neutral-300">Phone</label>
                  <input value={data.phone} onChange={e => setData(d => ({ ...d, phone: e.target.value }))} type="tel" required className="mt-1 w-full rounded-md bg-neutral-950 border border-neutral-800 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400/40" />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-sm text-neutral-300">Email</label>
                  <input value={data.email} onChange={e => setData(d => ({ ...d, email: e.target.value }))} type="email" required className="mt-1 w-full rounded-md bg-neutral-950 border border-neutral-800 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400/40" />
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-neutral-800 bg-neutral-900 p-6">
              <h2 className="text-xl font-bold">Shipping Address</h2>
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-sm text-neutral-300">Address</label>
                  <input value={data.address} onChange={e => setData(d => ({ ...d, address: e.target.value }))} type="text" required className="mt-1 w-full rounded-md bg-neutral-950 border border-neutral-800 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400/40" />
                </div>
                <div>
                  <label className="block text-sm text-neutral-300">City</label>
                  <input value={data.city} onChange={e => setData(d => ({ ...d, city: e.target.value }))} type="text" required className="mt-1 w-full rounded-md bg-neutral-950 border border-neutral-800 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400/40" />
                </div>
                <div>
                  <label className="block text-sm text-neutral-300">Province</label>
                  <select value={data.province} onChange={e => setData(d => ({ ...d, province: e.target.value }))} required className="mt-1 w-full rounded-md bg-neutral-950 border border-neutral-800 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400/40">
                    <option value="">Select province</option>
                    <option>Sindh</option>
                    <option>Punjab</option>
                    <option>Khyber Pakhtunkhwa</option>
                    <option>Balochistan</option>
                    <option>Islamabad</option>
                    <option>Gilgit-Baltistan</option>
                    <option>Azad Kashmir</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-neutral-300">Postal Code</label>
                  <input value={data.postal} onChange={e => setData(d => ({ ...d, postal: e.target.value }))} type="text" required className="mt-1 w-full rounded-md bg-neutral-950 border border-neutral-800 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400/40" />
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-neutral-800 bg-neutral-900 p-6">
              <h2 className="text-xl font-bold">Shipping Method</h2>
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className={`rounded-md border px-4 py-3 cursor-pointer ${shipping === 'standard' ? 'border-yellow-400 text-yellow-300' : 'border-neutral-800 text-neutral-300'}`}>
                  <input className="hidden" type="radio" name="ship" checked={shipping === 'standard'} onChange={() => setShipping('standard')} />
                  <div className="flex items-center justify-between"><span>Standard Delivery</span><span>{formatCurrency(500)}</span></div>
                </label>
                <label className={`rounded-md border px-4 py-3 cursor-pointer ${shipping === 'express' ? 'border-yellow-400 text-yellow-300' : 'border-neutral-800 text-neutral-300'}`}>
                  <input className="hidden" type="radio" name="ship" checked={shipping === 'express'} onChange={() => setShipping('express')} />
                  <div className="flex items-center justify-between"><span>Express (1-2 days)</span><span>{formatCurrency(1000)}</span></div>
                </label>
              </div>
            </div>

            <div className="rounded-2xl border border-neutral-800 bg-neutral-900 p-6">
              <h2 className="text-xl font-bold">Payment Method</h2>
              <div className="mt-4">
                <label className="flex items-center justify-between rounded-md border border-yellow-400 bg-yellow-400/5 px-4 py-4 cursor-pointer">
                  <div className="flex items-center gap-3">
                    <div className="flex h-5 w-5 items-center justify-center rounded-full border-2 border-yellow-400">
                      <div className="h-2.5 w-2.5 rounded-full bg-yellow-400" />
                    </div>
                    <span className="font-semibold text-white">Cash on Delivery</span>
                  </div>
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-yellow-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </label>
                <p className="mt-2 text-sm text-neutral-400">Pay accurately in cash when your order is delivered.</p>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3">
              <Link to="/cart" className="rounded-md border border-neutral-700 px-4 py-2 font-semibold text-neutral-200">Back to cart</Link>
              <button disabled={disabled} type="submit" className="rounded-md bg-yellow-400 text-black px-5 py-3 font-semibold disabled:opacity-50">Place order</button>
            </div>
          </form>

          <div>
            <div className="rounded-2xl border border-neutral-800 bg-neutral-900 p-6">
              <h2 className="text-xl font-bold">Order Summary</h2>
              <div className="mt-4 space-y-3">
                {items.map(i => (
                  <div key={i.id} className="flex items-center gap-3">
                    <div className="h-12 w-12 overflow-hidden rounded bg-neutral-800 flex-shrink-0">
                      <ProductImage product={i} alt={i.name} className="h-12 w-12 object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-semibold truncate">{i.name}</div>
                      <div className="text-xs text-neutral-400">Qty {i.qty}</div>
                    </div>
                    <div className="text-sm font-semibold">{formatCurrency(i.qty * i.price)}</div>
                  </div>
                ))}
              </div>
              <div className="mt-6 space-y-2 text-sm">
                <div className="flex items-center justify-between text-neutral-300"><span>Subtotal</span><span className="font-semibold text-neutral-100">{formatCurrency(subtotal)}</span></div>
                <div className="flex items-center justify-between text-neutral-300"><span>Shipping</span><span className="font-semibold text-neutral-100">{formatCurrency(shippingCost)}</span></div>
                <div className="flex items-center justify-between text-neutral-300"><span>Tax</span><span className="font-semibold text-neutral-100">{formatCurrency(tax)}</span></div>
                <div className="flex items-center justify-between text-neutral-100 mt-2 text-base font-extrabold"><span>Total</span><span>{formatCurrency(total)}</span></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
