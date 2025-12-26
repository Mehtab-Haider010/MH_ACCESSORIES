import { createContext, useContext, useEffect, useMemo, useState } from 'react'

const CartContext = createContext(null)

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try {
      const raw = localStorage.getItem('cart_v1')
      return raw ? JSON.parse(raw) : []
    } catch (_) {
      return []
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem('cart_v1', JSON.stringify(items))
    } catch (_) {}
  }, [items])

  const add = (product, qty = 1) => {
    setItems(prev => {
      const idx = prev.findIndex(i => i.id === product.id)
      if (idx >= 0) {
        const next = [...prev]
        next[idx] = { ...next[idx], qty: next[idx].qty + qty }
        return next
      }
      return [...prev, { id: product.id, name: product.name, price: product.price, image: product.image, category: product.category, qty }]
    })
  }

  const remove = (id) => {
    setItems(prev => prev.filter(i => i.id !== id))
  }

  const update = (id, qty) => {
    setItems(prev => prev.map(i => i.id === id ? (qty <= 0 ? null : { ...i, qty }) : i).filter(Boolean))
  }

  const clear = () => setItems([])

  const count = useMemo(() => items.reduce((s, i) => s + i.qty, 0), [items])
  const subtotal = useMemo(() => items.reduce((s, i) => s + i.qty * i.price, 0), [items])

  const value = { items, add, remove, update, clear, count, subtotal }
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  return useContext(CartContext)
}
