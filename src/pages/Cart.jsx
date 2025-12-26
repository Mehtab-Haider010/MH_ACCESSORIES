import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'
import { formatCurrency } from '../utils/currency.js'
import ProductImage from '../components/ProductImage.jsx'

export default function Cart() {
  const { items, update, remove, clear, subtotal } = useCart()

  return (
    <div className="py-10 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl sm:text-4xl font-extrabold">Your Cart</h1>

        {items.length === 0 ? (
          <div className="mt-10 rounded-xl border border-neutral-800 bg-neutral-900 p-8 text-center">
            <div className="text-neutral-300">Your cart is empty.</div>
            <Link to="/products" className="mt-4 inline-flex items-center rounded-md bg-yellow-400 text-black px-5 py-3 font-semibold">Continue shopping</Link>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-4">
              {items.map(i => (
                <div key={i.id} className="rounded-xl border border-neutral-800 bg-neutral-900 p-4 flex items-center gap-4">
                  <div className="h-20 w-20 overflow-hidden rounded-md bg-neutral-800 flex-shrink-0">
                    <ProductImage product={i} alt={i.name} className="h-20 w-20 object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm text-yellow-400 font-semibold">{i.category}</div>
                    <div className="font-semibold truncate">{i.name}</div>
                    <div className="text-neutral-300 text-sm mt-0.5">{formatCurrency(i.price)} each</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button onClick={() => update(i.id, i.qty - 1)} className="w-8 h-8 inline-flex items-center justify-center rounded-md border border-neutral-700 text-neutral-200">-</button>
                    <input value={i.qty} onChange={(e)=>{ const v = parseInt(e.target.value||'0',10); if(!Number.isNaN(v)) update(i.id, v) }} className="w-12 text-center rounded-md bg-neutral-950 border border-neutral-800 px-2 py-1 text-sm" />
                    <button onClick={() => update(i.id, i.qty + 1)} className="w-8 h-8 inline-flex items-center justify-center rounded-md border border-neutral-700 text-neutral-200">+</button>
                  </div>
                  <div className="w-24 text-right font-semibold">{formatCurrency(i.qty * i.price)}</div>
                  <button onClick={() => remove(i.id)} className="ml-2 text-sm text-neutral-400 hover:text-red-400">Remove</button>
                </div>
              ))}
            </div>

            <div>
              <div className="rounded-xl border border-neutral-800 bg-neutral-900 p-6">
                <h2 className="text-xl font-bold">Order Summary</h2>
                <div className="mt-4 flex items-center justify-between text-neutral-300">
                  <div>Subtotal</div>
                  <div className="font-semibold text-neutral-100">{formatCurrency(subtotal)}</div>
                </div>
                <div className="mt-1 text-sm text-neutral-400">Shipping and taxes calculated at checkout.</div>
                <Link to="/checkout" className="mt-6 w-full inline-flex items-center justify-center rounded-md bg-yellow-400 text-black px-4 py-2 font-semibold">Checkout</Link>
                <button onClick={clear} className="mt-3 w-full rounded-md border border-neutral-700 px-4 py-2 font-semibold text-neutral-200">Clear cart</button>
                <Link to="/products" className="mt-3 w-full inline-flex items-center justify-center rounded-md border border-neutral-700 px-4 py-2 font-semibold text-neutral-200">Continue shopping</Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
