'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

type Tone = 'paper' | 'tint'

interface SectionShellProps {
  /** Two-digit dossier index, e.g. "01". */
  index: string
  /** Uppercase section label, e.g. "Capability". */
  label: string
  id?: string
  tone?: Tone
  title?: React.ReactNode
  lede?: React.ReactNode
  /** Optional action rendered opposite the heading block. */
  aside?: React.ReactNode
  children: React.ReactNode
  className?: string
}

/**
 * The site's only section frame: a hairline top rule, a numbered dossier
 * header, and a staggered reveal that fires once as the block scrolls in.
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

    // Content must be readable immediately if the browser cannot observe.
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
      { threshold: 0.1, rootMargin: '0px 0px -8% 0px' }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const step = (ms: number, extra = '') => ({
    style: { '--d': `${ms}ms` } as React.CSSProperties,
    className: `reveal-on-scroll ${shown ? 'is-shown' : ''} ${extra}`,
  })

  return (
    <section
      ref={ref}
      id={id}
      className={`border-t border-line ${tone === 'tint' ? 'surface-tint' : 'surface-paper'}`}
    >
      <div className={`mx-auto w-full max-w-measure px-5 py-20 sm:px-8 lg:py-28 ${className}`}>
        <div {...step(0, 'rule rule-draw mb-10')} aria-hidden />

        <header className="grid gap-8 lg:grid-cols-12 lg:gap-12">
          <div {...step(60, 'flex items-baseline gap-4 lg:col-span-3')}>
            <span className="t-index text-[2.5rem] leading-none sm:text-[3.25rem]">{index}</span>
            <span className="t-label pt-1">{label}</span>
          </div>

          <div {...step(140, 'lg:col-span-9')}>
            {title && (
              <h2 className="t-display text-[2rem] sm:text-[2.75rem] lg:text-[3.25rem]">{title}</h2>
            )}
            {lede && <p className="t-body mt-5 max-w-2xl">{lede}</p>}
          </div>

          {aside && <div {...step(220, 'lg:col-span-12 lg:justify-self-start')}>{aside}</div>}
        </header>

        <div {...step(300, 'mt-14 lg:mt-16')}>{children}</div>
      </div>
    </section>
  )
}

/** Full-bleed hairline, used to separate dense rows. */
export function Rule({ className = '' }: { className?: string }) {
  return <div aria-hidden className={`rule ${className}`} />
}

/** Small square marker + text. Never colour-only: the label carries meaning. */
export function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 border border-line-strong px-2.5 py-1 text-[0.6875rem] font-bold uppercase tracking-[0.14em] text-ink-500">
      <span aria-hidden className="h-1.5 w-1.5 bg-signal" />
      {children}
    </span>
  )
}

/** Text link with a rule that grows on hover — the site's only inline link. */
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
    <Link
      href={href}
      className={`focus-ring group inline-flex items-center gap-2.5 font-display text-sm font-bold uppercase tracking-[0.08em] text-ink-900 ${className}`}
    >
      {children}
      <span className="relative h-px w-6 bg-line-strong transition-all duration-300 ease-editorial group-hover:w-10 group-hover:bg-signal-deep" />
      <ArrowRight className="h-4 w-4 transition-transform duration-300 ease-editorial group-hover:translate-x-1" />
    </Link>
  )
}
