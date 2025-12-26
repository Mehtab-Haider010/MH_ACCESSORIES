import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { formatCurrency } from '../utils/currency.js'
import ProductImage from '../components/ProductImage.jsx'

export default function CheckoutSuccess() {
  const [order, setOrder] = useState(null)

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem('last_order')
      if (raw) setOrder(JSON.parse(raw))
    } catch {}
  }, [])

  if (!order) {
    return (
      <div className="py-12">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <h1 className="text-3xl font-extrabold">Order placed</h1>
          <p className="mt-2 text-neutral-300">Thanks for your purchase.</p>
          <Link to="/products" className="mt-6 inline-flex items-center rounded-md bg-yellow-400 text-black px-5 py-3 font-semibold">Continue shopping</Link>
        </div>
      </div>
    )
  }

  return (
    <div className="py-10 sm:py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="rounded-2xl border border-neutral-800 bg-neutral-900 p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold">Thank you!</h1>
              <div className="text-neutral-300 mt-1">Your order has been placed.</div>
            </div>
            <div className="text-sm text-neutral-400">Order ID: <span className="font-semibold text-neutral-200">{order.id}</span></div>
          </div>

          <div className="mt-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-3">
              {order.items.map(i => (
                <div key={i.id} className="flex items-center gap-3 rounded-xl border border-neutral-800 bg-neutral-950 p-3">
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

            <div>
              <div className="rounded-xl border border-neutral-800 bg-neutral-950 p-6">
                <h2 className="text-lg font-bold">Summary</h2>
                <div className="mt-4 space-y-2 text-sm">
                  <div className="flex items-center justify-between text-neutral-300"><span>Subtotal</span><span className="font-semibold text-neutral-100">{formatCurrency(order.charges.subtotal)}</span></div>
                  <div className="flex items-center justify-between text-neutral-300"><span>Shipping</span><span className="font-semibold text-neutral-100">{formatCurrency(order.charges.shipping)}</span></div>
                  <div className="flex items-center justify-between text-neutral-300"><span>Tax</span><span className="font-semibold text-neutral-100">{formatCurrency(order.charges.tax)}</span></div>
                  <div className="flex items-center justify-between text-neutral-100 mt-2 text-base font-extrabold"><span>Total</span><span>{formatCurrency(order.charges.total)}</span></div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 rounded-xl border border-neutral-800 bg-neutral-950 p-6">
              <h2 className="text-lg font-bold">Shipping to</h2>
              <div className="mt-3 text-sm text-neutral-300">
                <div className="font-semibold text-neutral-100">{order.contact.name}</div>
                <div>{order.contact.address}</div>
                <div>{order.contact.city}, {order.contact.province} {order.contact.postal}</div>
                <div className="mt-1 text-neutral-400">{order.contact.phone} · {order.contact.email}</div>
              </div>
            </div>
            <div className="rounded-xl border border-neutral-800 bg-neutral-950 p-6">
              <h2 className="text-lg font-bold">Shipping method</h2>
              <div className="mt-3 text-sm text-neutral-300">{order.shippingMethod === 'express' ? 'Express (1-2 days)' : 'Standard (3-5 days)'}</div>
            </div>
          </div>

          <div className="mt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <Link to="/products" className="inline-flex items-center rounded-md border border-neutral-700 px-4 py-2 font-semibold text-neutral-200">Continue shopping</Link>
            <div className="text-sm text-neutral-400">A confirmation has been saved in your browser. Reference: <span className="text-neutral-200">{order.id}</span></div>
          </div>
        </div>
      </div>
    </div>
  )
}
