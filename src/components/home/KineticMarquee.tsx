const MARQUEE_ITEMS = [
  'BRANDING',
  'ADVERTISING',
  'DIGITAL MARKETING',
  'WEB DEVELOPMENT',
  'SOCIAL MEDIA MARKETING',
  'UI/UX DESIGNING',
  'AI & TECHNICAL SEO',
  'PR & AUTHORITY',
  'PERFORMANCE MARKETING',
]

/** One seamless copy of the ticker. Both rows must be byte-identical in width. */
function MarqueeRow({ decorative = false }: { decorative?: boolean }) {
  return (
    <div aria-hidden={decorative || undefined} className="flex shrink-0 items-center">
      {MARQUEE_ITEMS.map((label) => (
        <span key={label} className="flex shrink-0 items-center gap-5 px-5 sm:gap-7 sm:px-7">
          <span className="font-display text-[0.6875rem] font-extrabold uppercase tracking-[0.22em] text-ink-700 sm:text-xs">
            {label}
          </span>
          {/* Yellow as a mark: a 6px square separating disciplines. */}
          <span aria-hidden className="h-1.5 w-1.5 shrink-0 bg-signal" />
        </span>
      ))}
    </div>
  )
}

/**
 * Full-bleed service ticker directly beneath the hero.
 * It is a band, not a dossier section: no heading, no SectionShell frame, so the
 * track can bleed edge-to-edge and loop seamlessly.
 */
export function KineticMarquee() {
  return (
    <div
      id="serviceMarquee"
      className="surface-tint w-full select-none overflow-hidden border-y border-line py-3.5"
    >
      <div
        className="marquee-track"
        style={{ '--marquee-dur': '44s' } as React.CSSProperties}
      >
        <MarqueeRow />
        <MarqueeRow decorative />
      </div>
    </div>
  )
}
