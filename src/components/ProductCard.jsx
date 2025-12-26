import { useState } from 'react'
import { useCart } from '../context/CartContext.jsx'
import { formatCurrency } from '../utils/currency.js'
import ProductImage from './ProductImage.jsx'

export default function ProductCard({ product }) {
  const { add } = useCart()
  const [added, setAdded] = useState(false)
  return (
    <div className="group card anim-card motion-safe:animate-fade-up overflow-hidden hover:border-yellow-400/50">
      <div className="h-44 w-full overflow-hidden bg-neutral-800">
        <ProductImage product={product} alt={product.name} className="h-44 w-full object-cover anim-image group-hover:scale-105" />
      </div>
      <div className="p-4">
        <div className="text-sm text-yellow-400 font-semibold">{product.category}</div>
        <h3 className="mt-1 font-semibold clamp-2">{product.name}</h3>
        <div className="mt-2 flex items-center justify-between">
          <div className="text-lg font-extrabold">{formatCurrency(product.price)}</div>
          <div className="text-sm text-neutral-300">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 inline-block text-yellow-400" viewBox="0 0 20 20" fill="currentColor"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.88 8.72c-.783-.57-.38-1.81.588-1.81H6.93a1 1 0 00.95-.69l1.07-3.292z" /></svg>
            {' '}{(product.rating || 0).toFixed(1)}
          </div>
        </div>
        <p className="mt-2 text-sm text-neutral-300 clamp-2">{product.description}</p>
        <button
          onClick={() => { add(product); setAdded(true); setTimeout(() => setAdded(false), 1000) }}
          disabled={added}
          className={`mt-4 w-full rounded-md px-4 py-2 font-semibold ${added ? 'bg-green-500 text-black' : 'bg-yellow-400 text-black'}`}
        >
          {added ? 'Added' : 'Add to cart'}
        </button>
      </div>
    </div>
  )
}

