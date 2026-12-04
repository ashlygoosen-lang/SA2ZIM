'use client'

import { useEffect, useState } from 'react'

export function CartLink() {
  const [count, setCount] = useState(0)
  useEffect(() => {
    const read = () => {
      try { setCount(Object.values(JSON.parse(localStorage.getItem('sa2zim-cart') || '{}') as Record<string, number>).reduce((a, b) => a + b, 0)) } catch { setCount(0) }
    }
    read()
    window.addEventListener('sa2zim-cart-updated', read)
    window.addEventListener('storage', read)
    return () => { window.removeEventListener('sa2zim-cart-updated', read); window.removeEventListener('storage', read) }
  }, [])
  return (
    <a href="/?cart=1" className="relative rounded-lg border border-white/25 px-4 py-2 text-sm font-bold text-white">
      Basket
      <span className="ml-2 rounded-full bg-[#f2b705] px-2 py-0.5 text-xs font-extrabold text-[#0a3f29]">{count}</span>
    </a>
  )
}
