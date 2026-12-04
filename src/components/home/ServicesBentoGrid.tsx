'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'

interface ServiceItem {
  id: string
  slug: string
  title: string
  shortDesc: string
  content: string
  metricsBadge: string
  featuresJson: string
  order: number
  category: string
}

/**
 * Exact 6-Card Color & Visual Themes matching digikit.in's Services Card Fan
 * (Yellow #FEDA15, White #FFFFFF, Dark #334155, Slate Grey/Purple, Yellow, Yellow)
 */
const FAN_CARD_THEMES = [
  {
    cardBg: 'bg-[#FEDA15]',
    textColor: 'text-[#334155]',
    descColor: 'text-[#334155]/80',
    arrowColor: 'text-[#334155]',
    visualBg: 'from-[#334155] via-[#334155] to-[#334155]',
    visualTag: 'NEXT.JS 15 • BENTO UI • EDGE SSR',
  },
  {
    cardBg: 'bg-white',
    textColor: 'text-[#334155]',
    descColor: 'text-[#374151]',
    arrowColor: 'text-[#334155]',
    visualBg: 'from-[#334155] via-[#334155] to-slate-950',
    visualTag: 'VIRAL REELS • COMMUNITY • PAID SOCIAL',
  },
  {
    cardBg: 'bg-[#334155] border border-white/15',
    textColor: 'text-white',
    descColor: 'text-white/75',
    arrowColor: 'text-[#FEDA15]',
    visualBg: 'from-[#334155] via-[#334155] to-[#334155]',
    visualTag: 'GOOGLE AI OVERVIEWS • TECHNICAL SEO',
  },
  {
    cardBg: 'bg-[#334155]',
    textColor: 'text-white',
    descColor: 'text-white/80',
    arrowColor: 'text-[#FEDA15]',
    visualBg: 'from-[#334155] via-[#334155] to-[#334155]',
    visualTag: 'CREATOR PODS • AUTHORITY PR',
  },
  {
    cardBg: 'bg-[#FEDA15]',
    textColor: 'text-[#334155]',
    descColor: 'text-[#334155]/80',
    arrowColor: 'text-[#334155]',
    visualBg: 'from-[#334155] via-[#334155] to-[#334155]',
    visualTag: 'ALGORITHMIC ROAS • META CAPI • PMAX',
  },
  {
    cardBg: 'bg-[#FEDA15]',
    textColor: 'text-[#334155]',
    descColor: 'text-[#334155]/80',
    arrowColor: 'text-[#334155]',
    visualBg: 'from-[#334155] via-[#334155] to-[#334155]',
    visualTag: 'CRO SPRINTS • MULTIVARIATE TESTING',
  },
]

export function ServicesBentoGrid({ services }: { services: ServiceItem[] }, options?: { category?: string }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const total = services.length || 1
  const filteredServices = options?.category
    ? services.filter((s) => s.category === options.category)
    : services

  // Auto-advance every 3000ms (3 seconds) matching digikit.in's exact card fan behavior
  useEffect(() => {
    if (isPaused || filteredServices.length <= 1) return
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % filteredServices.length)
    }, 3000)
    return () => clearInterval(timer)
  }, [isPaused, filteredServices.length])

  const handleAdvance = () => {
    setActiveIndex((prev) => (prev + 1) % total)
  }

  /**
   * Computes circular offset around the 6-card ring (-2, -1, 0, +1, +2)
   */
  const getCircularOffset = (index: number) => {
    let diff = index - activeIndex
    if (diff > total / 2) diff -= total
    if (diff < -total / 2) diff += total
    return diff
  }

  return (
    <section className="w-full py-12 sm:py-20 bg-[#334155] text-white overflow-hidden border-b border-white/15">
      <div className="w-[95%] max-w-[1400px] mx-auto">
        
        {/* Digikit Oversized Watermark Heading + Centered Foreground H2 */}
        <div className="relative text-center py-4 flex flex-col items-center justify-center">
          <span aria-hidden="true" className="digikit-watermark font-digikit select-none block">
            SERVICES
          </span>
          <h2 className="relative -mt-8 sm:-mt-14 font-digikit text-2xl sm:text-4xl font-black uppercase tracking-[0.2em] text-white">
            Services
          </h2>
        </div>

        {/* ====================================================================
            DIGIKIT 1:1 AUTO-MOVING 900px-PIVOT 3D ARC CARD FAN STAGE
            Auto-rotates every 3.0s + advances on click
           ==================================================================== */}
        <div
          onClick={handleAdvance}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="relative h-[530px] sm:h-[600px] w-full overflow-hidden cursor-pointer select-none mt-4"
        >
          {filteredServices.map((service, idx) => {
            const offset = getCircularOffset(idx)
            const theme = FAN_CARD_THEMES[idx % FAN_CARD_THEMES.length]

            let features: string[] = []
            try {
              features = JSON.parse(service.featuresJson)
            } catch {}

            // Responsive transforms: smaller translation and card width on small screens (<640px)
            const isCenter = offset === 0
            const isRight = offset === 1
            const isLeft = offset === -1
            const isFarLeft = offset === -2

            return (
              <article
                key={service.slug}
                onClick={(e) => {
                  e.stopPropagation()
                  if (offset !== 0) {
                    setActiveIndex(idx)
                  } else {
                    handleAdvance()
                  }
                }}
                className={`absolute left-1/2 top-4 flex h-[480px] sm:h-[500px] w-[290px] sm:w-[340px] flex-col items-center rounded-2xl text-center transition-all duration-700 ease-in-out shadow-[0_25px_70px_rgba(0,0,0,0.65)] ${theme.cardBg} ${
                  isCenter
                    ? 'translate-x-[-50%] rotate-0 scale-100 z-30 opacity-100 pointer-events-auto'
                    : isRight
                    ? 'translate-x-[calc(-50%+140px)] sm:translate-x-[calc(-50%+300px)] rotate-[12deg] sm:rotate-[20deg] scale-95 z-20 opacity-40 sm:opacity-90 pointer-events-auto'
                    : isLeft
                    ? 'translate-x-[calc(-50%-140px)] sm:translate-x-[calc(-50%-300px)] rotate-[-12deg] sm:rotate-[-20deg] scale-95 z-20 opacity-40 sm:opacity-90 pointer-events-auto'
                    : isFarLeft
                    ? 'translate-x-[calc(-50%-280px)] sm:translate-x-[calc(-50%-600px)] rotate-[-25deg] sm:rotate-[-40deg] scale-90 z-10 opacity-0 pointer-events-none'
                    : 'translate-x-[calc(-50%+280px)] sm:translate-x-[calc(-50%+600px)] rotate-[25deg] sm:rotate-[40deg] scale-90 z-10 opacity-0 pointer-events-none'
                }`}
                style={{
                  transformOrigin: 'center 850px',
                }}
              >
                {/* Top Digikit Curved Arrow Icon (mt-8 mb-6, 48x48) */}
                <div className={`mt-7 mb-5 ${theme.arrowColor}`}>
                  <svg
                    width="44"
                    height="44"
                    viewBox="0 0 64 64"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    {/* Exact Digikit blocky curved arrow silhouette */}
                    <path
                      d="M10 46C24 46 36 41 50 16M50 16H24M50 16V42"
                      stroke="currentColor"
                      strokeWidth="8"
                      strokeLinecap="square"
                      strokeLinejoin="miter"
                    />
                  </svg>
                </div>

                {/* Uppercase Title */}
                <h3 className={`mb-3 px-4 font-digikit text-lg sm:text-xl font-black uppercase leading-snug ${theme.textColor}`}>
                  {service.title}
                </h3>

                {/* Short Description */}
                <p className={`mb-6 px-5 text-xs sm:text-sm leading-relaxed font-medium line-clamp-3 ${theme.descColor}`}>
                  {service.shortDesc}
                </p>

                {/* Bottom Full-Bleed Visual Container with Floating Vertical Text-Swap CTA */}
                <div className="relative mt-auto h-[215px] w-full overflow-hidden rounded-b-lg">
                  <div className={`w-full h-full bg-gradient-to-br ${theme.visualBg} p-5 flex flex-col justify-between text-left`}>
                    <div className="flex items-center justify-between">
                      <span className="text-[9px] font-mono uppercase tracking-widest text-[#FEDA15]">
                        {theme.visualTag}
                      </span>
                      <span className="px-2 py-0.5 rounded bg-[#FEDA15]/20 text-[#FEDA15] font-mono text-[10px] font-bold">
                        {service.metricsBadge}
                      </span>
                    </div>

                    {/* Visual Deliverable Preview Bars */}
                    <div className="space-y-1.5 my-auto pb-8">
                      {features.slice(0, 2).map((feat, fIdx) => (
                        <div
                          key={fIdx}
                          className="px-3 py-1.5 rounded-md bg-white/10 backdrop-blur-sm border border-white/10 text-[11px] text-white font-medium truncate"
                        >
                          ✦ {feat}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Subtle dark overlay */}
                  <div className="absolute inset-0 bg-[#334155]/10 pointer-events-none"></div>

                  {/* Digikit Exact Floating Yellow CTA with Vertical Text-Swap ("Discover" -> "Lets Talk") */}
                  <Link
                    href={`/services#${service.slug}`}
                    onClick={(e) => e.stopPropagation()}
                    className="group absolute bottom-3.5 left-1/2 -translate-x-1/2 flex items-center gap-2 bg-[#FEDA15] hover:bg-[#FFB800] text-[#334155] px-6 py-3 rounded-xl font-display font-black text-xs uppercase tracking-wider shadow-2xl whitespace-nowrap"
                  >
                    <div className="relative h-4 overflow-hidden flex flex-col items-center">
                      <span className="block leading-4 transition-all duration-300 group-hover:-translate-y-10">
                        Discover
                      </span>
                      <span className="absolute top-10 left-0 right-0 block leading-4 transition-all duration-300 group-hover:-translate-y-10">
                        Lets Talk
                      </span>
                    </div>
                    <ArrowUpRight className="w-4 h-4 stroke-[3]" />
                  </Link>
                </div>
              </article>
            )
          })}
        </div>

        {/* Auto-Rotate Status Indicator Dots & Centered "View More" Pill Button */}
        <div className="flex flex-col items-center gap-5 mt-2">
          <div className="flex items-center gap-2">
            {services.map((s, idx) => (
              <button
                key={s.slug}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Show ${s.title}`}
                className={`h-2 rounded-full transition-all duration-500 cursor-pointer ${
                  activeIndex === idx ? 'w-8 bg-[#FEDA15]' : 'w-2 bg-white/25 hover:bg-white/50'
                }`}
              />
            ))}
          </div>

          <Link
            href="/services"
            className="inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full bg-white hover:bg-[#FEDA15] text-[#334155] font-digikit font-bold text-xs uppercase tracking-[0.18em] transition-colors shadow-xl"
          >
            <span>View More</span>
            <ArrowUpRight className="w-4 h-4 stroke-[3]" />
          </Link>
        </div>

      </div>
    </section>
  )
}
