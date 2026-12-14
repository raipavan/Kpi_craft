'use client'

import { useEffect, useRef } from 'react'
import { MReveal } from '@/components/mandelo/MReveal'
import type { PageSectionBlock } from '@/lib/strapi'

type FeatureGridBlock = Extract<PageSectionBlock, { __component: 'sections.feature-grid' }>

const TONES = ['green', 'pink', 'orange'] as const
const GLYPHS = ['◎', '✳', '↗'] as const

const CARDS = [
  {
    num: '01',
    tag: 'Insight',
    title: 'Discover',
    body: 'We zoom in on your goals, buyers and numbers — auditing SEO, paid media, funnel friction and the stories your brand is already telling.',
    glyph: '◎',
    tone: 'green',
  },
  {
    num: '02',
    tag: 'Architecture',
    title: 'Design',
    body: 'Then we zoom out: one 90-day roadmap where brand, content, interfaces and channels are built to compound instead of compete.',
    glyph: '✳',
    tone: 'pink',
  },
  {
    num: '03',
    tag: 'Compounding',
    title: 'Dominate',
    body: 'We connect every specialist into one accountable pod, execute weekly and reallocate budget to what creates verified pipeline.',
    glyph: '↗',
    tone: 'orange',
  },
]

/**
 * Scroll-driven methodology deck: the three cards drift at different speeds,
 * tilt with the pointer and report their position through a progress meter.
 * Disabled entirely when the visitor asks for reduced motion.
 */
export function MMethodology({ content }: { content?: FeatureGridBlock } = {}) {
  const sectionRef = useRef<HTMLElement | null>(null)
  const disabled = content?.enabled === false

  const cards =
    content?.items?.length
      ? content.items.map((item, idx) => ({
          num: String(idx + 1).padStart(2, '0'),
          tag: item.tag || CARDS[idx % CARDS.length].tag,
          title: item.title,
          body: item.description || '',
          glyph: GLYPHS[idx % GLYPHS.length],
          tone: TONES[idx % TONES.length],
        }))
      : CARDS

  useEffect(() => {
    if (disabled) return
    const section = sectionRef.current
    if (!section) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const cards = Array.from(section.querySelectorAll<HTMLElement>('.mk-meth-card'))
    let frame = 0
    let inView = false

    const paint = () => {
      frame = 0
      if (!inView) return
      const rect = section.getBoundingClientRect()
      const vh = window.innerHeight
      const span = rect.height + vh
      const progress = Math.min(1, Math.max(0, (vh - rect.top) / span))

      section.style.setProperty('--mk-meth-progress', progress.toFixed(4))

      cards.forEach((card, index) => {
        const centre = index - (cards.length - 1) / 2
        const drift = (0.5 - progress) * centre * 34
        const swing = (0.5 - progress) * centre * 2.4
        card.style.setProperty('--py', `${drift.toFixed(2)}px`)
        card.style.setProperty('--rot', `${swing.toFixed(2)}deg`)
      })
    }

    const onScroll = () => {
      if (frame) return
      frame = window.requestAnimationFrame(paint)
    }

    const observer = new IntersectionObserver(
      (entries) => {
        inView = entries[0]?.isIntersecting ?? false
        if (inView) onScroll()
      },
      { rootMargin: '220px 0px' }
    )
    observer.observe(section)

    const cleanups: Array<() => void> = []

    cards.forEach((card) => {
      const move = (event: PointerEvent) => {
        if (window.matchMedia('(pointer: coarse)').matches) return
        const box = card.getBoundingClientRect()
        const x = (event.clientX - box.left) / box.width - 0.5
        const y = (event.clientY - box.top) / box.height - 0.5
        card.style.setProperty('--tiltx', `${(-y * 5).toFixed(2)}deg`)
        card.style.setProperty('--tilty', `${(x * 7).toFixed(2)}deg`)
        card.style.setProperty('--mx', `${(x * 20).toFixed(2)}px`)
        card.style.setProperty('--my', `${(y * 20).toFixed(2)}px`)
      }
      const leave = () => {
        card.style.setProperty('--tiltx', '0deg')
        card.style.setProperty('--tilty', '0deg')
        card.style.setProperty('--mx', '0px')
        card.style.setProperty('--my', '0px')
      }

      card.addEventListener('pointermove', move)
      card.addEventListener('pointerleave', leave)
      cleanups.push(() => {
        card.removeEventListener('pointermove', move)
        card.removeEventListener('pointerleave', leave)
      })
    })

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    paint()

    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) window.cancelAnimationFrame(frame)
      cleanups.forEach((fn) => fn())
    }
  }, [disabled])

  if (disabled) return null

  return (
    <section className="mk-meth" id="methodology" ref={sectionRef}>
      <div className="mk-container">
        <MReveal className="mk-meth-head">
          <span className="mk-eyebrow">{content?.eyebrow || 'The way we work'}</span>
          <h2 className="mk-display">{content?.heading || 'The KPI Kraft Methodology'}</h2>
          <p>
            {content?.subheading ||
              'A great growth moment feels effortless to the customer. The work behind it is anything but. Three moves, one integrated team, measured against the metrics that actually move your business.'}
          </p>
        </MReveal>

        <div className="mk-meth-meter" aria-hidden>
          <span />
        </div>

        <div className="mk-meth-grid">
          {cards.map((card, index) => (
            <MReveal key={card.title} delay={index * 100} className="mk-meth-item">
              <article className={`mk-meth-card ${card.tone}`}>
                <div className="mk-meth-card-top">
                  <span className="num">{card.num}</span>
                  <span>{card.tag}</span>
                </div>

                <div className="mk-meth-art" aria-hidden>
                  <span className="mk-meth-orbit" />
                  <span className="mk-meth-core">{card.glyph}</span>
                  <span className="mk-meth-chip">{card.num}</span>
                </div>

                <div>
                  <h3>{card.title}</h3>
                  <p>{card.body}</p>
                </div>
              </article>
            </MReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
