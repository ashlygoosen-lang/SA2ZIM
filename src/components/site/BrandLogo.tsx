import Link from 'next/link'

export function BrandLogo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" aria-label="SA2ZIM home" className="brand-logo">
      <span className="brand-mark" aria-hidden="true">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 8h12l-1 12H7L6 8Z" /><path d="M9 8V7a3 3 0 0 1 6 0v1" /></svg>
      </span>
      <span className={`brand-text ${light ? 'light' : ''}`}>
        <strong>SA<span>2</span>ZIM</strong>
        <small>SHOP SA. DELIVER ZIM.</small>
      </span>
    </Link>
  )
}
