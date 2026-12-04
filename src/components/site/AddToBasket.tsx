'use client'

import { useState } from 'react'

export function addToStoredBasket(id: string, qty = 1) {
  try {
    const cart = JSON.parse(localStorage.getItem('sa2zim-cart') || '{}') as Record<string, number>
    cart[id] = Math.min(50, (cart[id] || 0) + qty)
    localStorage.setItem('sa2zim-cart', JSON.stringify(cart))
    window.dispatchEvent(new Event('sa2zim-cart-updated'))
  } catch {
    /* storage unavailable */
  }
}

export function AddToBasket({ id, disabled, label = 'Add to basket', compact = false, withQty = false }: { id: string; disabled?: boolean; label?: string; compact?: boolean; withQty?: boolean }) {
  const [qty, setQty] = useState(1)
  const [done, setDone] = useState(false)
  const add = () => {
    addToStoredBasket(id, qty)
    setDone(true)
    setTimeout(() => setDone(false), 1500)
  }
  return (
    <div className="flex items-center gap-3">
      {withQty && (
        <div className="flex items-center rounded-lg border border-zinc-200">
          <button type="button" aria-label="Decrease quantity" className="px-3 py-2 text-lg" onClick={() => setQty((q) => Math.max(1, q - 1))}>−</button>
          <span className="w-8 text-center text-sm font-bold">{qty}</span>
          <button type="button" aria-label="Increase quantity" className="px-3 py-2 text-lg" onClick={() => setQty((q) => Math.min(50, q + 1))}>+</button>
        </div>
      )}
      <button
        type="button"
        disabled={disabled}
        onClick={add}
        className={`rounded-lg bg-[#16834A] font-bold text-white transition hover:bg-[#0f6b3b] disabled:cursor-not-allowed disabled:bg-zinc-300 ${compact ? 'px-3 py-2 text-xs' : 'px-6 py-3 text-sm'}`}
      >
        {done ? 'Added ✓' : label}
      </button>
    </div>
  )
}
