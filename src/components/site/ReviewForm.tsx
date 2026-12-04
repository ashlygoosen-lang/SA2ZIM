'use client'

import { useState, useTransition } from 'react'
import { submitReview } from '@/app/(frontend)/shop-actions'

export function ReviewForm({ productId }: { productId: string }) {
  const [rating, setRating] = useState(5)
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null)
  const [pending, start] = useTransition()
  if (msg?.ok) return <p className="rounded-lg bg-green-50 p-4 text-sm font-semibold text-green-800">{msg.text}</p>
  return (
    <form
      className="space-y-3 rounded-xl border border-zinc-200 bg-white p-5"
      action={(fd) => {
        fd.set('productId', productId)
        fd.set('rating', String(rating))
        start(async () => {
          const r = await submitReview(fd)
          setMsg(r.ok ? { ok: true, text: 'Thank you! Your review will appear once our team has approved it.' } : { ok: false, text: r.error })
        })
      }}
    >
      <h3 className="font-extrabold text-[#0a3f29]">Write a review</h3>
      <div className="flex gap-1" role="radiogroup" aria-label="Rating">
        {[1, 2, 3, 4, 5].map((n) => (
          <button type="button" key={n} aria-label={`${n} stars`} onClick={() => setRating(n)} className={`text-2xl ${n <= rating ? 'text-amber-500' : 'text-zinc-300'}`}>★</button>
        ))}
      </div>
      <input name="title" required maxLength={120} placeholder="Review title" className="w-full rounded-lg border border-zinc-200 px-3 py-2 text-sm" />
      <textarea name="body" required minLength={10} maxLength={2000} rows={4} placeholder="What did you think?" className="w-full rounded-lg border border-zinc-200 px-3 py-2 text-sm" />
      {msg && !msg.ok && <p className="text-sm text-red-600" role="alert">{msg.text}</p>}
      <button disabled={pending} className="rounded-lg bg-[#16834A] px-5 py-2.5 text-sm font-bold text-white disabled:opacity-60">{pending ? 'Sending…' : 'Submit review'}</button>
    </form>
  )
}
