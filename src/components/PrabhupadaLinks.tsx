import { ArrowUpRight } from 'lucide-react'

export const prabhupadaLinks = [
  { label: 'prabhupadavani.org', href: 'https://prabhupadavani.org', note: 'Hear his lectures, books and talks' },
  { label: 'vedabase.io', href: 'https://vedabase.io', note: 'Read his books online' },
]

/** "Know more about Srila Prabhupada" — two outbound buttons. `dark` is for teal sections, otherwise pearl/sand. */
export function PrabhupadaLinks({ dark = false, className = '' }: { dark?: boolean; className?: string }) {
  return (
    <div className={className}>
      <p className={`font-display text-2xl md:text-3xl ${dark ? 'text-brass-soft' : 'text-teal'}`}>Know more about Srila Prabhupada</p>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        {prabhupadaLinks.map((l, i) => (
          <a
            key={l.href}
            href={l.href}
            target="_blank"
            rel="noreferrer"
            title={l.note}
            className={`btn ${i === 0 ? 'btn-brass' : dark ? 'btn-ghost-light' : 'btn-ghost-dark'}`}
          >
            {l.label} <ArrowUpRight className="btn-arrow h-4 w-4" aria-hidden />
          </a>
        ))}
      </div>
    </div>
  )
}