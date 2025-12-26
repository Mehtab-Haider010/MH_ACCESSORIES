import { useMemo, useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { PRODUCTS } from '../data/products.js'
import ProductCard from '../components/ProductCard.jsx'
import { supabase } from '../utils/supabaseClient'

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [q, setQ] = useState(searchParams.get('search') || '')
  const [cat, setCat] = useState('All')
  const [sort, setSort] = useState('featured')
  const [catOpen, setCatOpen] = useState(false)
  const [sortOpen, setSortOpen] = useState(false)

  const sortLabels = {
    'featured': 'Featured',
    'price-asc': 'Price: Low to High',
    'price-desc': 'Price: High to Low',
    'rating-desc': 'Rating: High to Low',
  }

  useEffect(() => {
    fetchProducts()
  }, [])

  const fetchProducts = async () => {
    try {
      setLoading(true)
      const { data, error } = await supabase
        .from('products')
        .select('*')

      if (error) throw error

      if (data && data.length > 0) {
        setProducts(data)
      } else {
        // Fallback to static if empty
        setProducts(PRODUCTS)
      }
    } catch (error) {
      console.error('Error fetching products:', error)
      setProducts(PRODUCTS)
    } finally {
      setLoading(false)
    }
  }

  const items = useMemo(() => {
    let arr = products.filter(p =>
      (cat === 'All' || p.category === cat) &&
      (q.trim().length === 0 ||
        p.name.toLowerCase().includes(q.toLowerCase()) ||
        p.category?.toLowerCase().includes(q.toLowerCase())
      )
    )
    if (sort === 'price-asc') arr.sort((a, b) => a.price - b.price)
    else if (sort === 'price-desc') arr.sort((a, b) => b.price - a.price)
    else if (sort === 'rating-desc') arr.sort((a, b) => b.rating - a.rating)
    else arr.sort((a, b) => (b.rating || 0) - (a.rating || 0) || a.price - b.price) // Handle missing ratings safely
    return arr
  }, [q, cat, sort, products])

  return (
    <div className="py-10 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl sm:text-4xl font-extrabold">Products</h1>
            <p className="text-neutral-300 mt-1">Browse cameras, lenses, accessories, and parts.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <div className="relative">
              <input
                value={q}
                onChange={e => {
                  const val = e.target.value
                  setQ(val)
                  setSearchParams(prev => {
                    if (val) prev.set('search', val)
                    else prev.delete('search')
                    return prev
                  }, { replace: true })
                }}
                type="text"
                placeholder="Search products"
                className="w-64 rounded-md bg-neutral-900 border border-neutral-800 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400/40"
              />
              <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-neutral-500">⌕</span>
            </div>
            <div className="relative group" onMouseLeave={() => setCatOpen(false)}>
              <button type="button" onClick={() => setCatOpen(v => !v)} className="rounded-md bg-neutral-900 border border-neutral-800 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400/40 flex items-center gap-2">
                Category: <span className="font-semibold text-yellow-400">{cat}</span>
                <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-neutral-400" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 111.06 1.06l-4.24 4.24a.75.75 0 01-1.06 0L5.21 8.29a.75.75 0 01.02-1.08z" clipRule="evenodd" /></svg>
              </button>
              <div className={`absolute z-20 mt-1 w-48 rounded-md border border-neutral-800 bg-neutral-900 shadow-soft ${catOpen ? 'block' : 'hidden'} group-hover:block`}>
                <ul className="py-1">
                  {['All', 'Cameras', 'Lenses', 'Accessories', 'Parts'].map(c => (
                    <li key={c}>
                      <button
                        type="button"
                        onClick={() => { setCat(c); setCatOpen(false) }}
                        className={`block w-full text-left px-3 py-2 text-sm hover:bg-neutral-800 ${cat === c ? 'text-yellow-400 font-semibold' : 'text-neutral-200'}`}
                      >
                        {c === 'All' ? 'All Categories' : c}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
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
          <div className="mt-12 text-center text-neutral-400">No products found. Try adjusting filters.</div>
        ) : (
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {items.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        )}
      </div>
    </div>
  )
}
