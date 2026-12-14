'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import type { PageHeroContent } from '@/lib/strapi'

interface Study {
  slug: string
  clientName: string
  category: string
  coverImage?: string
}

const TILE_IMAGES = [
  '/images/services/seo.jpg',
  '/images/services/ads.jpg',
  '/images/services/social.jpg',
  '/images/services/ai-seo.jpg',
  '/images/services/web-dev.jpg',
  '/images/services/cro.jpg',
]

const TILE_CLASSES = ['mk-tile-1', 'mk-tile-2', 'mk-tile-3', 'mk-tile-4', 'mk-tile-5', 'mk-tile-6']

export function MHero({
  studies = [],
  h1Override,
  heroTiles = [],
  heroContent,
}: {
  studies?: Study[]
  h1Override?: string
  heroTiles?: string[]
  heroContent?: PageHeroContent
}) {
  const heroRef = useRef<HTMLElement | null>(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const markReady = () => setReady(true)
    const win = window as Window & { __kpiIntroDone?: boolean }
    if (win.__kpiIntroDone) {
      const timer = window.setTimeout(markReady, 120)
      return () => window.clearTimeout(timer)
    }
    window.addEventListener('kpi:intro-done', markReady)
    return () => window.removeEventListener('kpi:intro-done', markReady)
  }, [])

  useEffect(() => {
    const hero = heroRef.current
    if (!hero) return

    let frame = 0
    const updateScroll = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const shift = Math.min(window.scrollY, window.innerHeight * 1.25)
        hero.style.setProperty('--shift', `${shift.toFixed(1)}px`)
      })
    }

    const updatePointer = (event: PointerEvent) => {
      const x = (event.clientX / window.innerWidth - 0.5) * 18
      const y = (event.clientY / window.innerHeight - 0.5) * 18
      hero.style.setProperty('--mx', `${x.toFixed(2)}px`)
      hero.style.setProperty('--my', `${y.toFixed(2)}px`)
    }

    updateScroll()
    window.addEventListener('scroll', updateScroll, { passive: true })
    window.addEventListener('pointermove', updatePointer, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', updateScroll)
      window.removeEventListener('pointermove', updatePointer)
    }
  }, [])

  return (
    <section ref={heroRef} className="mk-hero" aria-label="KPI Kraft introduction">
      <div className="mk-hero-plane p1" aria-hidden />
      <div className="mk-hero-plane p2" aria-hidden />
      <div className="mk-hero-plane p3" aria-hidden />

      <div className="mk-hero-tiles">
        {TILE_IMAGES.map((src, index) => {
          const study = studies[index]
          const tileSrc =
            heroTiles[index] || (index === 0 ? heroContent?.heroImage : undefined) || study?.coverImage || src
          const tile = (
            <>
              <Image
                src={tileSrc}
                alt={study ? `${study.clientName} case study` : 'KPI Kraft growth work'}
                width={420}
                height={520}
                sizes="(min-width: 1200px) 14vw, 20vw"
                priority={index < 3}
              />
              {study && (
                <span className="mk-tile-label">
                  {study.clientName}
                  <i aria-hidden>↗</i>
                </span>
              )}
            </>
          )

          if (!study) {
            return (
              <div key={src} className={`mk-tile ${TILE_CLASSES[index]}`} aria-hidden>
                {tile}
              </div>
            )
          }

          return (
            <Link
              key={src}
              href={`/case-studies/${study.slug}`}
              className={`mk-tile ${TILE_CLASSES[index]}`}
              aria-label={`View ${study.clientName} case study`}
              data-mk-cursor="view"
            >
              {tile}
            </Link>
          )
        })}
      </div>

      <div className={`mk-hero-inner ${ready ? 'is-ready' : ''}`}>
        {h1Override || heroContent?.headline ? (
          <h1>
            <span className="mk-hero-line">
              <span>{h1Override || heroContent?.headline}</span>
            </span>
          </h1>
        ) : (
          <h1>
            <span className="mk-hero-line">
              <span>Design.</span>
            </span>
            <span className="mk-hero-line">
              <span>Develop.</span>
            </span>
            <span className="mk-hero-line">
              <span>Dominate.</span>
            </span>
          </h1>
        )}

        <p className="mk-hero-sub">{heroContent?.subheadline || 'the digital space.'}</p>

        <div className="mk-hero-footer">
          <Link href={heroContent?.primaryCtaUrl || '/contact'} className="mk-hero-cta">
            {heroContent?.primaryCtaLabel || 'Start a project'}
            <i aria-hidden>↗</i>
          </Link>
          <span className="mk-hero-loc">{heroContent?.badgeText || 'Bengaluru · San Francisco'}</span>
        </div>
      </div>

      <div className="mk-scroll-hint" aria-hidden>
        Scroll
        <span />
      </div>
    </section>
  )
}
