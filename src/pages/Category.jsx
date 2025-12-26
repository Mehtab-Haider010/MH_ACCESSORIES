import { useMemo, useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
/* import { PRODUCTS } from '../data/products.js' REMOVED */
import ProductCard from '../components/ProductCard.jsx'
import { supabase } from '../utils/supabaseClient'

const VALID_CATEGORIES = ['Cameras', 'Lenses', 'Accessories', 'Parts']

export default function Category() {
  const { category } = useParams()
  const initialCat = decodeURIComponent(category || '')
  const title = VALID_CATEGORIES.includes(initialCat) ? initialCat : 'All'

  const [products, setProducts] = useState([])
  const [q, setQ] = useState('')
  const [sort, setSort] = useState('featured')
  const [sortOpen, setSortOpen] = useState(false)
  const [loading, setLoading] = useState(true)

  const sortLabels = {
    'featured': 'Featured',
    'price-asc': 'Price: Low to High',
    'price-desc': 'Price: High to Low',
    'rating-desc': 'Rating: High to Low',
  }

  useEffect(() => {
    fetchProducts()
  }, [title])

  const fetchProducts = async () => {
    try {
      setLoading(true)
      let query = supabase.from('products').select('*')

      if (title !== 'All') {
        query = query.eq('category', title)
      }

      const { data, error } = await query

      if (error) throw error
      setProducts(data || [])
    } catch (error) {
      console.error('Error fetching category products:', error)
    } finally {
      setLoading(false)
    }
  }

  const items = useMemo(() => {
    let arr = [...products]
    if (q.trim()) {
      arr = arr.filter(p => p.name.toLowerCase().includes(q.toLowerCase()))
    }
    if (sort === 'price-asc') arr.sort((a, b) => a.price - b.price)
    else if (sort === 'price-desc') arr.sort((a, b) => b.price - a.price)
    else if (sort === 'rating-desc') arr.sort((a, b) => (b.rating || 0) - (a.rating || 0))
    else arr.sort((a, b) => (b.rating || 0) - (a.rating || 0) || a.price - b.price)
    return arr
  }, [q, sort, products])

  return (
    <div className="py-10 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl sm:text-4xl font-extrabold">{title}</h1>
            <p className="text-neutral-300 mt-1">Browse {title === 'All' ? 'all products' : title.toLowerCase()} at MH Accessories.</p>
            <div className="mt-1 text-sm text-neutral-400">View all: {VALID_CATEGORIES.map((c, i) => (
              <span key={c}>
                {i > 0 && <span className="text-neutral-600"> · </span>}
                <Link className="hover:text-yellow-400" to={`/products/${encodeURIComponent(c)}`}>{c}</Link>
              </span>
            ))}</div>
          </div>
          <div className="flex flex-wrap gap-3">
            <div className="relative">
              <input value={q} onChange={e => setQ(e.target.value)} type="text" placeholder="Search products" className="w-64 rounded-md bg-neutral-900 border border-neutral-800 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400/40" />
              <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-neutral-500">⌕</span>
            </div>
            <div className="relative group" onMouseLeave={() => setSortOpen(false)}>
              <button type="button" onClick={() => setSortOpen(v => !v)} className="rounded-md bg-neutral-900 border border-neutral-800 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400/40 flex items-center gap-2">
                Sort: <span className="font-semibold text-yellow-400">{sortLabels[sort]}</span>
                <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-neutral-400" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 111.06 1.06l-4.24 4.24a.75.75 0 01-1.06 0L5.21 8.29a.75.75 0 01.02-1.08z" clipRule="evenodd" /></svg>
              </button>
              <div className={`absolute z-20 mt-1 w-60 rounded-md border border-neutral-800 bg-neutral-900 shadow-soft ${sortOpen ? 'block' : 'hidden'} group-hover:block`}>
                <ul className="py-1">
                  {Object.entries(sortLabels).map(([value, label]) => (
                    <li key={value}>
                      <button
                        type="button"
                        onClick={() => { setSort(value); setSortOpen(false) }}
                        className={`block w-full text-left px-3 py-2 text-sm hover:bg-neutral-800 ${sort === value ? 'text-yellow-400 font-semibold' : 'text-neutral-200'}`}
                      >
                        {label}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {items.length === 0 ? (
          <div className="mt-12 text-center text-neutral-400">No products found. Try adjusting search.</div>
        ) : (
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {items.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        )}
      </div>
    </div>
  )
}
