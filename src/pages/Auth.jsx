import { useState, useEffect } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { supabase } from '../utils/supabaseClient'

const SRC_LOGIN = (() => {
  try {
    const map = import.meta.glob('../**/login.png', { eager: true, as: 'url' })
    const vals = Object.values(map)
    return vals.length ? vals[0] : null
  } catch (_) {
    return null
  }
})()

const PasswordInput = ({ name, required = true, className = '' }) => {
  const [show, setShow] = useState(false)
  return (
    <div className="relative mt-1">
      <input
        name={name}
        type={show ? 'text' : 'password'}
        required={required}
        className={`${className} pr-10`}
      />
      <button
        type="button"
        onClick={() => setShow(!show)}
        className="absolute right-3 top-1/2 -translate-y-1/2 text-yellow-400 hover:text-yellow-300 focus:outline-none transition-colors"
        tabIndex={-1}
      >
        {show ? (
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
            <path fillRule="evenodd" d="M3.28 2.22a.75.75 0 00-1.06 1.06l14.5 14.5a.75.75 0 101.06-1.06l-1.745-1.745A10.02 10.02 0 0021.2 10c0-3.37-1.722-6.28-4.417-8.136-.532 1.378-1.579 2.535-2.909 3.235l-1.428-1.429A7.514 7.514 0 0113.8 3.036C12.639 2.872 11.354 2.898 10.126 3.125a.75.75 0 00-1.05 1.06 8.97 8.97 0 012.396-.535A8.525 8.525 0 0010 3.5c-2.458 0-4.717.973-6.417 2.58L3.28 2.22zM2.8 5.66l2.164 2.164C4.694 8.7 4.545 9.344 4.545 10c0 3.038 2.628 5.5 5.875 5.5.94 0 1.815-.226 2.593-.62l2.36 2.36C13.868 18.232 12.012 18.5 10.42 18.5c-5.25 0-8-5-8-8 0-2.02.73-3.791 1.94-5.16.142-.16.29-.313.44-.458z" clipRule="evenodd" />
          </svg>
        ) : (
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
            <path d="M10 12.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5z" />
            <path fillRule="evenodd" d="M.664 10.59a1.651 1.651 0 010-1.186A10.004 10.004 0 0110 3c4.257 0 7.893 2.66 9.336 6.41.147.381.146.804 0 1.186A10.004 10.004 0 0110 17c-4.257 0-7.893-2.66-9.336-6.41zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
          </svg>
        )}
      </button>
    </div>
  )
}

export default function Auth() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const initialTab = searchParams.get('mode') === 'login' ? 'login' : 'signup'

  const [loading, setLoading] = useState(false)
  const [tab, setTab] = useState(initialTab)
  const [heroSrc, setHeroSrc] = useState('/login.png')

  useEffect(() => {
    const tryImage = (path) => new Promise((resolve) => {
      const img = new Image()
      img.onload = () => resolve(path)
      img.onerror = () => resolve(null)
      img.src = path
    })
      ; (async () => {
        let path = await tryImage('/login.png')
        if (!path) path = await tryImage('/assest/login.png')
        if (!path) path = await tryImage('/assets/login.png')
        if (!path && SRC_LOGIN) path = SRC_LOGIN
        if (!path) path = 'https://images.unsplash.com/photo-1519183071298-a2962be96f83?q=80&w=1600&auto=format&fit=crop'
        setHeroSrc(path)
      })()
  }, [])

  return (
    <main className="min-h-screen flex flex-col lg:flex-row">
      {/* Left Column: Image - Takes up 60% of width on large screens (lg:w-3/5) to be dominant */}
      <div className="w-full lg:w-3/5 relative hidden lg:block bg-neutral-900 border-r border-neutral-800">
        <div className="absolute inset-0">
          <img src={heroSrc} alt="Auth" className="w-full h-full object-cover" loading="lazy" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
        <div className="relative h-full flex flex-col justify-end p-12">
          <div className="text-yellow-400 font-extrabold text-4xl">MH Accessories</div>
          <p className="text-neutral-200 mt-4 text-xl max-w-lg">Join creators worldwide capturing stories with premium cameras, lenses, and gear.</p>
        </div>
      </div>

      {/* Right Column: Form - Takes up 40% of width (lg:w-2/5) */}
      <div className="w-full lg:w-2/5 flex flex-col justify-center px-6 py-12 lg:p-16 bg-black min-h-screen lg:min-h-0">
        <div className="w-full max-w-md mx-auto">
          <h1 className="text-3xl font-extrabold text-center mb-8">Welcome</h1>

          <div className="grid grid-cols-2 rounded-lg border border-neutral-800 bg-neutral-900 p-1 mb-8">
            <button onClick={() => setTab('signup')} className={`tab-btn rounded-md px-4 py-2 text-sm font-semibold transition-colors ${tab === 'signup' ? 'bg-neutral-800 text-white' : 'text-neutral-400 hover:text-neutral-200'}`}>Signup</button>
            <button onClick={() => setTab('login')} className={`tab-btn rounded-md px-4 py-2 text-sm font-semibold transition-colors ${tab === 'login' ? 'bg-neutral-800 text-white' : 'text-neutral-400 hover:text-neutral-200'}`}>Login</button>
          </div>

          {tab === 'login' ? (
            <form onSubmit={async (e) => {
              e.preventDefault()
              setLoading(true)
              const fd = new FormData(e.currentTarget)
              const email = fd.get('email')
              const password = fd.get('password')

              const { error } = await supabase.auth.signInWithPassword({
                email,
                password,
              })

              if (error) {
                alert(error.message)
              } else {
                navigate('/')
              }
              setLoading(false)
            }} className="space-y-4">
              <div>
                <label className="block text-sm text-neutral-300 mb-1">Email</label>
                <input name="email" type="email" required className="w-full rounded-md bg-neutral-900 border border-neutral-800 px-3 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400/40 transition-shadow" />
              </div>
              <div>
                <label className="block text-sm text-neutral-300 mb-1">Password</label>
                <PasswordInput name="password" className="w-full rounded-md bg-neutral-900 border border-neutral-800 px-3 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400/40 transition-shadow" />
              </div>
              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center gap-2 text-neutral-300 cursor-pointer">
                  <input type="checkbox" className="h-4 w-4 rounded border-neutral-700 bg-neutral-900 text-yellow-400 focus:ring-yellow-400/40" />
                  Remember me
                </label>
                <a href="#" className="text-yellow-400 hover:text-yellow-300">Forgot password?</a>
              </div>
              <button disabled={loading} type="submit" className="w-full rounded-md bg-yellow-400 text-black px-4 py-3 font-bold hover:bg-yellow-300 transition-colors disabled:opacity-50 mt-2">
                {loading ? 'Logging in...' : 'Login'}
              </button>
            </form>
          ) : (
            <form onSubmit={async (e) => {
              e.preventDefault()
              setLoading(true)
              const fd = new FormData(e.currentTarget)
              const email = fd.get('email')
              const password = fd.get('password')
              const confirm = fd.get('confirm')
              const fullName = fd.get('fullName')

              if (password !== confirm) {
                alert('Passwords do not match')
                setLoading(false)
                return
              }

              const { error } = await supabase.auth.signUp({
                email,
                password,
                options: {
                  data: { full_name: fullName },
                },
              })

              if (error) {
                alert(error.message)
              } else {
                alert('Signup successful! Please check your email for confirmation.')
                setTab('login')
              }
              setLoading(false)
            }} className="space-y-4">
              <div>
                <label className="block text-sm text-neutral-300 mb-1">Full Name</label>
                <input name="fullName" type="text" required className="w-full rounded-md bg-neutral-900 border border-neutral-800 px-3 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400/40 transition-shadow" />
              </div>
              <div>
                <label className="block text-sm text-neutral-300 mb-1">Email</label>
                <input name="email" type="email" required className="w-full rounded-md bg-neutral-900 border border-neutral-800 px-3 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400/40 transition-shadow" />
              </div>
              <div>
                <label className="block text-sm text-neutral-300 mb-1">Password</label>
                <PasswordInput name="password" className="w-full rounded-md bg-neutral-900 border border-neutral-800 px-3 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400/40 transition-shadow" />
              </div>
              <div>
                <label className="block text-sm text-neutral-300 mb-1">Confirm Password</label>
                <PasswordInput name="confirm" className="w-full rounded-md bg-neutral-900 border border-neutral-800 px-3 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400/40 transition-shadow" />
              </div>
              <button disabled={loading} type="submit" className="w-full rounded-md bg-yellow-400 text-black px-4 py-3 font-bold hover:bg-yellow-300 transition-colors disabled:opacity-50 mt-2">
                {loading ? 'Creating Account...' : 'Create Account'}
              </button>
            </form>
          )}
        </div>
      </div>
    </main>
  )
}
