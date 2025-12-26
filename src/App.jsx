import { Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'

// Pages
import Home from './pages/Home.jsx'
import Products from './pages/Products.jsx'
import About from './pages/About.jsx'
import Auth from './pages/Auth.jsx'
import Account from './pages/Account.jsx'
import Category from './pages/Category.jsx'
import Cart from './pages/Cart.jsx'
import Checkout from './pages/Checkout.jsx'
import CheckoutSuccess from './pages/CheckoutSuccess.jsx'
import Contact from './pages/Contact.jsx'
import ShippingReturns from './pages/ShippingReturns.jsx'
import FAQs from './pages/FAQs.jsx'
import Warranty from './pages/Warranty.jsx'

// Admin Pages
import AdminLayout from './components/AdminLayout.jsx'
import AdminDashboard from './pages/AdminDashboard.jsx'
import AdminProductForm from './pages/AdminProductForm.jsx'
import AdminOrders from './pages/AdminOrders.jsx'
import AdminOrderDetails from './pages/AdminOrderDetails.jsx'
import AdminMessages from './pages/AdminMessages.jsx'

export default function App() {
  const location = useLocation()
  const isAdminPromise = location.pathname.startsWith('/admin')

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 font-[Inter]">
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/products/:category" element={<Category />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/checkout/success" element={<CheckoutSuccess />} />
          <Route path="/about" element={<About />} />
          <Route path="/auth" element={<Auth />} />
          <Route path="/account" element={<Account />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/support/shipping-returns" element={<ShippingReturns />} />
          <Route path="/support/faq" element={<FAQs />} />
          <Route path="/support/warranty" element={<Warranty />} />

          {/* Admin Routes */}
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<AdminDashboard />} />
            <Route path="add-product" element={<AdminProductForm />} />
            <Route path="edit-product/:id" element={<AdminProductForm />} />
            <Route path="orders" element={<AdminOrders />} />
            <Route path="orders/:id" element={<AdminOrderDetails />} />
            <Route path="messages" element={<AdminMessages />} />
          </Route>
        </Routes>
      </main>
      {!isAdminPromise && <Footer />}
    </div>
  )
}
