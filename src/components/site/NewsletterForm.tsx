'use client'

import { useState, useTransition } from 'react'
import { subscribe } from '@/app/(frontend)/shop-actions'

export function NewsletterForm() {
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null)
  const [pending, start] = useTransition()
  return (
    <form
      className="sf-news"
      action={(fd) => start(async () => { const r = await subscribe(fd); setMsg({ ok: r.ok, text: r.message }) })}
    >
      <div className="sf-news-row">
        <label htmlFor="sf-email" className="sr-only">Email address</label>
        <input id="sf-email" name="email" type="email" required autoComplete="email" placeholder="Email address" />
        <input name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" className="sf-hp" />
        <button disabled={pending} aria-label="Subscribe">{pending ? '…' : 'Subscribe'}</button>
      </div>
      <p role="status" className={msg ? (msg.ok ? 'sf-ok' : 'sf-err') : ''}>{msg?.text}</p>
    </form>
  )
}
