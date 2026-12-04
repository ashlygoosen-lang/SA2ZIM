'use client'

import { useState, useTransition } from 'react'
import { toggleWishlist } from '@/app/(frontend)/shop-actions'

export function WishlistButton({ productId, initial, signedIn }: { productId: string; initial: boolean; signedIn: boolean }) {
  const [saved, setSaved] = useState(initial)
  const [pending, start] = useTransition()
  return (
    <button
      type="button"
      disabled={pending}
      aria-pressed={saved}
      onClick={() => {
        if (!signedIn) { window.location.href = '/account/login'; return }
        start(async () => { const r = await toggleWishlist(productId); if (r.ok) setSaved(Boolean(r.saved)) })
      }}
      className={`rounded-lg border px-4 py-3 text-sm font-bold ${saved ? 'border-rose-200 bg-rose-50 text-rose-700' : 'border-zinc-200 text-zinc-700'}`}
    >
      {saved ? '♥ Saved' : '♡ Save for later'}
    </button>
  )
}
