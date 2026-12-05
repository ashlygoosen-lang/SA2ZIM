'use client'

export function BackToTop() {
  return (
    <button type="button" className="sf-top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top">
      Back to top <span aria-hidden="true">↑</span>
    </button>
  )
}
