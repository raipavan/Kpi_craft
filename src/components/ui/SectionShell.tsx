'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

type Tone = 'paper' | 'tint'

interface SectionShellProps {
  /** Kept for content parity with the previous system. */
  index: string
  label: string
  id?: string
  tone?: Tone
  title?: React.ReactNode
  lede?: React.ReactNode
  aside?: React.ReactNode
  children: React.ReactNode
  className?: string
}

/**
 * Mandelo-inspired section frame: warm alternating surfaces, a compact
 * eyebrow and a large condensed heading that reveals as it scrolls in.
 */
export function SectionShell({
  index,
  label,
  id,
  tone = 'paper',
  title,
  lede,
  aside,
  children,
  className = '',
}: SectionShellProps) {
  const ref = useRef<HTMLElement | null>(null)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    if (typeof IntersectionObserver === 'undefined') {
      setShown(true)
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setShown(true)
          observer.disconnect()
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -6% 0px' }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const step = (ms: number, extra = '') => ({
    style: { '--mk-delay': `${ms}ms` } as React.CSSProperties,
    className: `mk-reveal ${shown ? 'is-in' : ''} ${extra}`,
  })

  return (
    <section
      ref={ref}
      id={id}
      className={`mk-section ${tone === 'tint' ? 'is-tint' : ''} ${className}`}
    >
      <div className="mk-container">
        <header {...step(0, 'grid gap-8 lg:grid-cols-12 lg:gap-12')}>
          <div className="lg:col-span-8">
            <div className="flex items-center gap-3">
              <span className="mk-eyebrow">{label}</span>
              <span className="font-display text-[0.65rem] font-bold tracking-[0.12em] text-ink-400">
                {index}
              </span>
            </div>
            {title && <h2 className="mk-display mt-5 text-[clamp(2.2rem,4.8vw,4.6rem)]">{title}</h2>}
            {lede && <p className="t-body mt-6 max-w-2xl">{lede}</p>}
          </div>

          {aside && (
            <div className="flex items-end lg:col-span-4 lg:justify-self-end">{aside}</div>
          )}
        </header>

        <div {...step(140, 'mt-12 lg:mt-16')}>{children}</div>
      </div>
    </section>
  )
}

/** Full-bleed hairline, used to separate dense rows. */
export function Rule({ className = '' }: { className?: string }) {
  return <div aria-hidden className={`h-px w-full bg-line ${className}`} />
}

/** Small pill marker. */
export function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-line-strong px-3 py-1.5 text-[0.625rem] font-semibold uppercase tracking-[0.13em] text-ink-700">
      <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-signal" />
      {children}
    </span>
  )
}

/** Text link with an arrow that slides on hover. */
export function ArrowLink({
  href,
  children,
  className = '',
}: {
  href: string
  children: React.ReactNode
  className?: string
}) {
  return (
    <Link href={href} className={`mk-text-link ${className}`}>
      {children}
      <ArrowRight className="h-3.5 w-3.5" />
    </Link>
  )
}
