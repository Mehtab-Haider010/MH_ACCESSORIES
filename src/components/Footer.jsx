import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import Logo from './Logo.jsx'

export default function Footer() {
  const { user } = useAuth()
  const year = new Date().getFullYear()
  return (
    <footer className="border-t border-neutral-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-6 gap-8">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3">
              <Logo heightClasses="h-14" alt="MH Accessories logo" priority={false} />
              <div className="text-2xl font-extrabold tracking-wide text-yellow-400">MH Accessories</div>
            </div>
            <p className="mt-2 text-neutral-300">Premium cameras, lenses, accessories, and parts to help you capture your vision.</p>
            <div className="mt-4 text-sm text-neutral-400">
              <div>Email: <a className="text-yellow-400 hover:text-yellow-300" href="mailto:mehtabhaidar1@gmail.com">mehtabhaidar1@gmail.com</a></div>
              <div>Phone: <a className="text-yellow-400 hover:text-yellow-300" href="tel:+923262810636">+923262810636</a></div>
            </div>
          </div>

          <div>
            <div className="text-sm uppercase tracking-wider text-neutral-400">Shop</div>
            <ul className="mt-3 space-y-2 text-neutral-300">
              <li><Link to="/products/Cameras" className="hover:text-yellow-400">Cameras</Link></li>
              <li><Link to="/products/Lenses" className="hover:text-yellow-400">Lenses</Link></li>
              <li><Link to="/products/Accessories" className="hover:text-yellow-400">Accessories</Link></li>
              <li><Link to="/products/Parts" className="hover:text-yellow-400">Parts</Link></li>
            </ul>
          </div>

          <div>
            <div className="text-sm uppercase tracking-wider text-neutral-400">Company</div>
            <ul className="mt-3 space-y-2 text-neutral-300">
              <li><Link to="/about" className="hover:text-yellow-400">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-yellow-400">Contact</Link></li>
              <li><Link to="/products" className="hover:text-yellow-400">All Products</Link></li>
            </ul>
          </div>

          <div>
            <div className="text-sm uppercase tracking-wider text-neutral-400">Support</div>
            <ul className="mt-3 space-y-2 text-neutral-300">
              <li><Link to="/support/shipping-returns" className="hover:text-yellow-400">Shipping & Returns</Link></li>
              <li><Link to="/support/warranty" className="hover:text-yellow-400">Warranty</Link></li>
              <li><Link to="/support/faq" className="hover:text-yellow-400">FAQs</Link></li>
            </ul>
          </div>

          {!user && (
            <div>
              <div className="text-sm uppercase tracking-wider text-neutral-400">Account</div>
              <ul className="mt-3 space-y-2 text-neutral-300">
                <li><Link to="/auth?mode=login" className="hover:text-yellow-400">Login</Link></li>
                <li><Link to="/auth?mode=signup" className="hover:text-yellow-400">Signup</Link></li>
              </ul>
            </div>
          )}
        </div>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="text-neutral-400"> {year} MH Accessories. All rights reserved.</div>
          <div className="flex items-center gap-6 text-neutral-300">
            <a href="#" target="_blank" rel="noreferrer" className="hover:text-yellow-400">Instagram</a>
            <a href="#" target="_blank" rel="noreferrer" className="hover:text-yellow-400">Facebook</a>
            <a href="#" target="_blank" rel="noreferrer" className="hover:text-yellow-400">YouTube</a>
            <a href="#" target="_blank" rel="noreferrer" className="hover:text-yellow-400">X</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
