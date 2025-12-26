import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { PRODUCTS } from '../data/products.js'
import ProductCard from '../components/ProductCard.jsx'
import { supabase } from '../utils/supabaseClient'

export default function Home() {
  const [featured, setFeatured] = useState([])
  const [searchQuery, setSearchQuery] = useState('')
  const navigate = useNavigate()

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery)}`)
    }
  }

  useEffect(() => {
    fetchFeaturedProducts()
  }, [])

  const fetchFeaturedProducts = async () => {
    try {
      const { data, error } = await supabase
        .from('products')
        .select('*')

      if (error) throw error

      if (data && data.length > 0) {
        // Sort by rating (if available) or just take recent ones
        // Assuming new products might not have rating, we can just show them or randomize
        setFeatured(data.slice(0, 8))
      } else {
        // Fallback to static data if DB is empty
        setFeatured([...PRODUCTS].sort((a, b) => b.rating - a.rating).slice(0, 8))
      }
    } catch (error) {
      console.error('Error fetching products:', error)
      // Fallback on error
      setFeatured([...PRODUCTS].sort((a, b) => b.rating - a.rating).slice(0, 8))
    }
  }
  const categories = [
    { name: 'Cameras', image: '/products/cameras/sony-a7-iv.jpg' },
    { name: 'Lenses', image: '/products/lenses/sony-fe-24-70mm-f-2-8-gm-ii.jpg' },
    { name: 'Accessories', image: '/products/accessories/manfrotto-befree-tripod.jpg' },
    { name: 'Parts', image: '/products/parts/np-fz100-battery.jpg' },
  ]

  return (
    <>
      <section className="relative min-h-[70vh] sm:min-h-[80vh]">
        <div className="absolute inset-0">
          <img src="/hero.png" alt="Hero" className="w-full h-full object-cover opacity-90" />
          <div className="absolute inset-0 bg-gradient-to-b from-neutral-950/30 via-neutral-950/40 to-neutral-950/90"></div>
        </div>
        <div className="relative container py-20 sm:py-28 h-full">
          <div className="max-w-3xl mx-auto flex flex-col items-center text-center">
            <h1 className="text-4xl sm:text-6xl font-extrabold leading-tight">Capture. Create. Inspire.</h1>
            <p className="mt-4 text-neutral-300 text-lg">Premium cameras, lenses, accessories, and parts for every creator.</p>

            <form onSubmit={handleSearch} className="mt-8 relative max-w-lg w-full">
              <div className="relative group">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="What are you looking for ?"
                  className="w-full pl-12 pr-4 py-4 rounded-full bg-neutral-950/60 backdrop-blur-md border border-neutral-700 text-neutral-100 placeholder:text-neutral-400 focus:outline-none focus:border-yellow-400/50 focus:ring-2 focus:ring-yellow-400/20 transition-all duration-300 ease-out shadow-lg hover:shadow-yellow-400/10 focus:shadow-yellow-400/20"
                />
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400 group-focus-within:text-yellow-400 transition-colors duration-300">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
                <button
                  type="submit"
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-full bg-yellow-400 text-black opacity-0 group-focus-within:opacity-100 -translate-x-2 group-focus-within:translate-x-0 transition-all duration-300 ease-out hover:bg-yellow-300 disabled:opacity-0"
                  disabled={!searchQuery.trim()}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                  </svg>
                </button>
              </div>
            </form>

            <div className="mt-8 flex gap-3">
              <Link to="/products" className="btn btn-primary px-5 py-3">Shop Now</Link>
              <a href="#featured" className="btn btn-ghost px-5 py-3">Explore</a>
            </div>
          </div>
        </div>
      </section>

      <section id="featured" className="py-12 sm:py-16 border-t border-neutral-900">
        <div className="container">
          <div className="flex items-end justify-between">
            <h2 className="text-2xl sm:text-3xl font-bold">Featured Products</h2>
            <Link to="/products" className="text-yellow-400 hover:text-yellow-300">View all</Link>
          </div>
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {featured.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 border-t border-neutral-900">
        <div className="container">
          <h2 className="text-2xl sm:text-3xl font-bold">Shop by Category</h2>
          <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-4">
            {categories.map(cat => (
              <Link
                key={cat.name}
                to={`/products/${encodeURIComponent(cat.name)}`}
                aria-label={`Shop ${cat.name}`}
                className="group relative overflow-hidden card anim-card motion-safe:animate-fade-up hover:border-yellow-400/50 focus:outline-none focus:ring-2 focus:ring-yellow-400/40"
              >
                <div className="relative h-36 sm:h-40 md:h-48 lg:h-56">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:opacity-90 anim-image group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/70 via-neutral-950/20 to-transparent"></div>
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                    <div className="font-semibold">{cat.name}</div>
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-neutral-300 group-hover:text-yellow-300 transition-colors" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l5 5a1 1 0 010 1.414l-5 5a1 1 0 11-1.414-1.414L13.586 11H4a1 1 0 110-2h9.586l-3.293-3.293a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 border-t border-neutral-900">
        <div className="container">
          <div className="card">
            <div className="card-body flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="text-2xl font-bold">Need advice choosing the right gear?</h3>
                <p className="text-neutral-300 mt-1">Chat with our support and get personalized recommendations.</p>
              </div>
              <Link to="/contact" className="btn btn-primary px-5 py-3">Contact Us</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
