'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft, ArrowRight } from 'lucide-react'

interface WorkStudy {
  slug: string
  title: string
  clientName: string
  year: string
  category: string
  summary: string
  resultsJson: string
  coverStyle?: string
  coverImage?: string
}

const COVER_IMAGES = [
  '/images/services/ai-seo.jpg',
  '/images/services/web-dev.jpg',
  '/images/services/seo.jpg',
  '/images/services/cro.jpg',
  '/images/services/ads.jpg',
  '/images/services/social.jpg',
]

const ACCENTS = ['#feda15', '#ffb800', '#263b5e', '#171a21', '#f3f4f6', '#ffffff']

const CARD_MAX = 760
const CARD_MIN = 280

function firstMetric(resultsJson: string): string {
  try {
    const results = JSON.parse(resultsJson) as { label: string; value: string }[]
    if (!results.length) return 'View case study'
    return `${results[0].value} ${results[0].label}`
  } catch {
    return 'View case study'
  }
}

export function MWork({ studies }: { studies: WorkStudy[] }) {
  const outerRef = useRef<HTMLElement | null>(null)
  const trackRef = useRef<HTMLDivElement | null>(null)
  const [active, setActive] = useState(0)
  const [ring, setRing] = useState(0)
  const count = Math.max(studies.length, 1)

  const sync = useCallback(() => {
    const outer = outerRef.current
    const track = trackRef.current
    if (!outer || !track) return

    const vw = window.innerWidth
    const cardW = Math.round(Math.min(Math.max(vw * 0.56, CARD_MIN), CARD_MAX))
    const gap = Math.round(Math.max(vw * 0.045, 18))
    const pad = Math.round((vw - cardW) / 2)

    outer.style.setProperty('--count', String(count))
    outer.style.setProperty('--work-card-w', `${cardW}px`)
    outer.style.setProperty('--work-gap', `${gap}px`)
    outer.style.setProperty('--work-pad', `${pad}px`)

    const total = Math.max(outer.offsetHeight - window.innerHeight, 1)
    const p = Math.min(Math.max(-outer.getBoundingClientRect().top / total, 0), 1)
    track.style.transform = `translate3d(${-(p * (count - 1) * (cardW + gap)).toFixed(1)}px, 0, 0)`
    setRing(p)
    setActive(Math.round(p * (count - 1)))
  }, [count])

  useEffect(() => {
    sync()
    let frame = 0
    const onScroll = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(sync)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', sync)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', sync)
    }
  }, [sync])

  const goTo = (index: number) => {
    const outer = outerRef.current
    if (!outer) return
    const clamped = Math.min(Math.max(index, 0), count - 1)
    const total = Math.max(outer.offsetHeight - window.innerHeight, 1)
    const p = count > 1 ? clamped / (count - 1) : 0
    window.scrollTo({ top: outer.offsetTop + p * total, behavior: 'smooth' })
  }

  const circumference = 2 * Math.PI * 32
  const offset = circumference * (1 - ring)

  return (
    <section
      ref={outerRef}
      className="mk-work"
      id="work"
      aria-label="Selected work"
      style={{ '--count': count } as React.CSSProperties}
    >
      <div className="mk-work-sticky">
        <div className="mk-work-heading" aria-hidden>
          Selected <em>work</em>
        </div>

        <div ref={trackRef} className="mk-work-track">
          {studies.map((study, index) => {
            const tags = study.category.split(/[\s&]+/).filter(Boolean).slice(0, 2)
            return (
              <Link
                key={study.slug}
                href={`/case-studies/${study.slug}`}
                className={`mk-work-card ${active === index ? 'is-active' : ''}`}
                style={{ '--accent': ACCENTS[index % ACCENTS.length] } as React.CSSProperties}
                aria-label={`${study.clientName} case study`}
                data-mk-cursor="view"
              >
                <div className="mk-work-card-media">
                  <Image
                    src={study.coverImage || COVER_IMAGES[index % COVER_IMAGES.length]}
                    alt=""
                    fill
                    sizes="(min-width: 900px) 56vw, 80vw"
                  />
                </div>
                <div className="mk-work-card-grain" aria-hidden />

                <div className="mk-work-card-top">
                  <div className="mk-work-tags">
                    {tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                    <span>{study.year}</span>
                  </div>
                  <span className="mk-work-index">{String(index + 1).padStart(2, '0')}</span>
                </div>

                <div className="mk-work-card-body">
                  <div>
                    <span className="mk-work-client">{study.clientName}</span>
                    <span className="mk-work-metric">{firstMetric(study.resultsJson)}</span>
                  </div>
                  <span className="mk-work-arrow" aria-hidden>
                    ↗
                  </span>
                </div>
              </Link>
            )
          })}
        </div>

        <div className="mk-work-ui">
          <div className="mk-work-ring" aria-label={`Case ${active + 1} of ${count}`}>
            <svg viewBox="0 0 68 68" aria-hidden>
              <circle className="ring-bg" cx="34" cy="34" r="32" />
              <circle
                className="ring-fg"
                cx="34"
                cy="34"
                r="32"
                strokeDasharray={circumference}
                strokeDashoffset={offset}
              />
            </svg>
            <span>{String(active + 1).padStart(2, '0')}</span>
          </div>

          <div className="mk-work-nav">
            <button type="button" onClick={() => goTo(active - 1)} disabled={active === 0} aria-label="Previous case">
              <ArrowLeft className="h-5 w-5" aria-hidden />
            </button>
            <button
              type="button"
              onClick={() => goTo(active + 1)}
              disabled={active >= count - 1}
              aria-label="Next case"
            >
              <ArrowRight className="h-5 w-5" aria-hidden />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
