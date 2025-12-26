import { useEffect, useState, useRef } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { supabase } from '../utils/supabaseClient.js'
import Logo from './Logo.jsx'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [shopOpen, setShopOpen] = useState(false)
  const [shopMenuOpen, setShopMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [unreadCount, setUnreadCount] = useState(0) // [NEW] Track unread messages
  const location = useLocation()
  const linkBase = 'text-neutral-300 hover:text-yellow-400 font-medium'
  const active = ({ isActive }) => isActive ? 'text-yellow-400 font-semibold' : linkBase
  const { count } = useCart()
  const { user } = useAuth()
  const hoverTimeoutRef = useRef(null)

  const openShopMenu = () => {
    if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current)
    setShopMenuOpen(true)
  }
  const scheduleCloseShopMenu = () => {
    if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current)
    hoverTimeoutRef.current = setTimeout(() => setShopMenuOpen(false), 120)
  }

  useEffect(() => {
    return () => {
      if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current)
    }
  }, [])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // [NEW] Check for unread messages
  useEffect(() => {
    const fetchUnread = async () => {
      if (!user?.email) return
      try {
        const { data } = await supabase
          .from('contact_messages')
          .select('id, status')
          .eq('email', user.email)
          .eq('status', 'Replied')

        if (data) {
          const readIds = JSON.parse(localStorage.getItem('readMsgIds') || '[]')
          const unread = data.filter(m => !readIds.includes(m.id)).length
          setUnreadCount(unread)
        }
      } catch (e) {
        console.error("Error confirming notifications", e)
      }
    }

    fetchUnread()
    // Poll every 10 seconds or when location changes (to update after reading)
    const interval = setInterval(fetchUnread, 10000)
    return () => clearInterval(interval)
  }, [user, location])

  return (
    <header className="sticky top-0 z-50 backdrop-blur bg-neutral-950/80 border-b border-neutral-800 shadow-soft">
      <div className="container">
        <div className={`flex items-center justify-between ${scrolled ? 'h-14 md:h-16' : 'h-16 md:h-20'} transition-[height] duration-300 motion-reduce:transition-none`}>
          <Link to="/" className="group flex items-center gap-3">
            <Logo
              heightClasses={scrolled ? 'h-10 md:h-12' : 'h-14 md:h-16'}
              className="shadow-soft transition-transform duration-200 group-hover:scale-[1.02] group-hover:opacity-95 motion-reduce:transition-none motion-reduce:transform-none"
              loading="eager"
              priority
            />
            <span className="hidden sm:inline text-xl md:text-2xl font-extrabold tracking-wide md:tracking-normal">
              <span className="text-yellow-400">MH</span>
              <span className="text-neutral-100"> Accessories</span>
            </span>
          </Link>
          <nav className="hidden md:flex items-center gap-8" aria-label="Primary">
            <NavLink to="/" className={active} end>Home</NavLink>
            <NavLink to="/products" className={active}>Products</NavLink>
            <div
              className="relative group"
              onMouseEnter={openShopMenu}
              onMouseLeave={scheduleCloseShopMenu}
              onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) scheduleCloseShopMenu() }}
            >
              <button
                type="button"
                className={`${linkBase} inline-flex items-center gap-1`}
                aria-haspopup="menu"
                aria-expanded={shopMenuOpen}
                aria-controls="desktop-shop-menu"
                onClick={() => setShopMenuOpen(v => !v)}
                onKeyDown={(e) => { if (e.key === 'Escape') setShopMenuOpen(false) }}
              >
                Shop
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4 text-neutral-400"><path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 111.06 1.06l-4.24 4.24a.75.75 0 01-1.06 0L5.21 8.29a.75.75 0 01.02-1.08z" clipRule="evenodd" /></svg>
              </button>
              <div id="desktop-shop-menu" onMouseEnter={openShopMenu} onMouseLeave={scheduleCloseShopMenu} className={`absolute left-0 top-full mt-2 w-56 rounded-md border border-neutral-800 bg-neutral-900 shadow-soft ${shopMenuOpen ? 'block' : 'hidden'}`}>
                <ul className="py-2 text-sm" role="menu" aria-label="Shop">
                  <li><Link to="/products" role="menuitem" className="block px-3 py-2 hover:bg-neutral-800">All Products</Link></li>
                  <li><Link to="/products/Cameras" role="menuitem" className="block px-3 py-2 hover:bg-neutral-800">Cameras</Link></li>
                  <li><Link to="/products/Lenses" role="menuitem" className="block px-3 py-2 hover:bg-neutral-800">Lenses</Link></li>
                  <li><Link to="/products/Accessories" role="menuitem" className="block px-3 py-2 hover:bg-neutral-800">Accessories</Link></li>
                  <li><Link to="/products/Parts" role="menuitem" className="block px-3 py-2 hover:bg-neutral-800">Parts</Link></li>
                </ul>
              </div>
            </div>
            <NavLink to="/about" className={active}>About</NavLink>
            <Link to="/cart" className="relative inline-flex items-center gap-2 text-neutral-300 hover:text-yellow-400 font-medium">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5"><path d="M2.25 3.75h1.386c.51 0 .957.344 1.091.837l.383 1.438m0 0 1.312 4.922m-.383-6.36H20.25a.75.75 0 01.728.944l-1.5 6a.75.75 0 01-.728.556H7.772m0 0l-.36-1.35m.36 1.35-1.5 5.625H18a.75.75 0 100-1.5H8.728" /></svg>
              {count > 0 && (<span className="absolute -top-2 -right-3 rounded-full bg-yellow-400 text-black text-xs px-1.5 py-0.5 font-bold">{count}</span>)}
              <span className="sr-only">Cart</span>
            </Link>
            {user ? (
              <NavLink to="/account" className={`${active} relative`}>
                Account
                {unreadCount > 0 && (
                  <span className="absolute -top-2 -right-3 text-yellow-500 animate-pulse relative inline-block">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
                      <path fillRule="evenodd" d="M5.25 9a6.75 6.75 0 0113.5 0v.75c0 2.123.8 4.057 2.118 5.52a.75.75 0 01-.297 1.206c-1.544.57-3.16.99-4.831 1.243a3.75 3.75 0 11-7.48 0 24.585 24.585 0 01-4.831-1.244.75.75 0 01-.298-1.205A8.217 8.217 0 005.25 9.75V9zm4.502 8.9a2.25 2.25 0 104.496 0 25.057 25.057 0 01-4.496 0z" clipRule="evenodd" />
                    </svg>
                    <span className="absolute -top-1 -right-1 bg-red-600 text-white text-[10px] font-bold px-1 rounded-full min-w-[16px] h-[16px] flex items-center justify-center border border-black shadow-sm">
                      {unreadCount}
                    </span>
                  </span>
                )}
              </NavLink>
            ) : (
              <Link to="/auth" className="btn btn-primary">Login / Signup</Link>
            )}
          </nav>
          <button aria-label="Open menu" onClick={() => setOpen(!open)} className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-md border border-neutral-700 text-neutral-200">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5"><path d="M3.75 6.75h1.5v1.5H3.75zM3.75 11.25h16.5v1.5H3.75zM3.75 15.75h16.5v1.5H3.75z" /></svg>
          </button>
        </div>
        {open && (
          <div className="md:hidden pb-4">
            <div className="flex flex-col gap-2">
              <NavLink onClick={() => { setOpen(false); setShopOpen(false) }} to="/" className={linkBase} end>Home</NavLink>
              <NavLink onClick={() => setOpen(false)} to="/products" className={linkBase}>Products</NavLink>
              <button
                onClick={() => setShopOpen(v => !v)}
                className={`${linkBase} inline-flex items-center justify-between`}
                aria-haspopup="menu"
                aria-expanded={shopOpen}
                aria-controls="mobile-shop-menu"
              >
                <span>Shop</span>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className={`w-4 h-4 transition-transform ${shopOpen ? 'rotate-180' : ''}`}><path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 111.06 1.06l-4.24 4.24a.75.75 0 01-1.06 0L5.21 8.29a.75.75 0 01.02-1.08z" clipRule="evenodd" /></svg>
              </button>
              {shopOpen && (
                <div id="mobile-shop-menu" role="menu" aria-label="Shop" className="ml-3 flex flex-col gap-1">
                  <Link role="menuitem" onClick={() => { setOpen(false); setShopOpen(false) }} to="/products" className="text-neutral-300 hover:text-yellow-400">All Products</Link>
                  <Link role="menuitem" onClick={() => { setOpen(false); setShopOpen(false) }} to="/products/Cameras" className="text-neutral-300 hover:text-yellow-400">Cameras</Link>
                  <Link role="menuitem" onClick={() => { setOpen(false); setShopOpen(false) }} to="/products/Lenses" className="text-neutral-300 hover:text-yellow-400">Lenses</Link>
                  <Link role="menuitem" onClick={() => { setOpen(false); setShopOpen(false) }} to="/products/Accessories" className="text-neutral-300 hover:text-yellow-400">Accessories</Link>
                  <Link role="menuitem" onClick={() => { setOpen(false); setShopOpen(false) }} to="/products/Parts" className="text-neutral-300 hover:text-yellow-400">Parts</Link>
                </div>
              )}
              <NavLink onClick={() => setOpen(false)} to="/about" className={linkBase}>About</NavLink>
              <Link onClick={() => setOpen(false)} to="/cart" className="btn btn-ghost w-full">Cart {count > 0 ? `(${count})` : ''}</Link>
              {user ? (
                <Link onClick={() => setOpen(false)} to="/account" className="btn btn-primary w-full relative">
                  My Account
                  {unreadCount > 0 && (
                    <span className="absolute top-2 right-4 text-yellow-400 animate-pulse relative inline-block">
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
                        <path fillRule="evenodd" d="M5.25 9a6.75 6.75 0 0113.5 0v.75c0 2.123.8 4.057 2.118 5.52a.75.75 0 01-.297 1.206c-1.544.57-3.16.99-4.831 1.243a3.75 3.75 0 11-7.48 0 24.585 24.585 0 01-4.831-1.244.75.75 0 01-.298-1.205A8.217 8.217 0 005.25 9.75V9zm4.502 8.9a2.25 2.25 0 104.496 0 25.057 25.057 0 01-4.496 0z" clipRule="evenodd" />
                      </svg>
                      <span className="absolute -top-1 -right-1 bg-red-600 text-white text-[10px] font-bold px-1 rounded-full min-w-[16px] h-[16px] flex items-center justify-center border border-black shadow-sm">
                        {unreadCount}
                      </span>
                    </span>
                  )}
                </Link>
              ) : (
                <Link onClick={() => setOpen(false)} to="/auth" className="btn btn-primary w-full">Login / Signup</Link>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  )
}

