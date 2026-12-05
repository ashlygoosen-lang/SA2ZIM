import { SiteShell } from './SiteShell'

export function InfoPage({ eyebrow, title, intro, children }: { eyebrow?: string; title: string; intro?: string; children: React.ReactNode }) {
  return (
    <SiteShell>
      <main className="mx-auto max-w-3xl px-5 py-12">
        {eyebrow && <p className="text-xs font-extrabold tracking-[.16em] text-[#16834A]">{eyebrow.toUpperCase()}</p>}
        <h1 className="mt-2 text-4xl font-extrabold tracking-tight text-[#0a3f29]">{title}</h1>
        {intro && <p className="mt-4 text-lg leading-relaxed text-zinc-600">{intro}</p>}
        <div className="info-prose mt-8">{children}</div>
      </main>
    </SiteShell>
  )
}
