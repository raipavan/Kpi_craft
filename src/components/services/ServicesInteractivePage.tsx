'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react'
import { ServicesHoverShowcase } from '@/components/services/ServicesHoverShowcase'

interface ServiceItem {
  slug: string
  title: string
  shortDesc: string
  content: string
  metricsBadge: string
  featuresJson: string
  order: number
}

const OUR_WORK_SLIDES = [
  {
    id: 'work-1',
    title: 'WAVE AI — BENTO SAAS REBUILD',
    category: 'WEB DEVELOPMENT & AI SEO',
    metric: '+540% Organic Traffic',
    bg: 'from-[#334155] via-[#334155] to-[#334155]',
  },
  {
    id: 'work-2',
    title: 'KANGAROO CARE — OMNI DEMAND',
    category: 'PERFORMANCE MARKETING',
    metric: '4.9x Verified ROAS',
    bg: 'from-[#334155] via-[#334155] to-[#334155]',
  },
  {
    id: 'work-3',
    title: 'FINFLOW — TREASURY AUTHORITY',
    category: 'TECHNICAL SEO & CONTENT',
    metric: '420K+ Monthly Visits',
    bg: 'from-[#334155] via-[#334155] to-[#334155]',
  },
  {
    id: 'work-4',
    title: 'LANCER — TALENT CLOUD CRO',
    category: 'UI/UX & CONVERSION RATE',
    metric: '+280% Enterprise Signups',
    bg: 'from-[#334155] via-slate-900 to-[#334155]',
  },
  {
    id: 'work-5',
    title: 'TITAN — SOCIAL REELS ENGINE',
    category: 'SOCIAL MEDIA MARKETING',
    metric: '12.4M+ Organic Reach',
    bg: 'from-[#334155] via-[#334155] to-[#334155]',
  },
  {
    id: 'work-6',
    title: 'GOLDMAN — EXECUTIVE PR HUB',
    category: 'BRANDING & AUTHORITY',
    metric: '#1 Google AI Overview',
    bg: 'from-[#334155] via-[#334155] to-[#334155]',
  },
]

export function ServicesInteractivePage({ services }: { services: ServiceItem[] }) {
  const [carouselIndex, setCarouselIndex] = useState(0)
  const [carouselPaused, setCarouselPaused] = useState(false)

  // Auto-advance work carousel every 3500ms
  useEffect(() => {
    if (carouselPaused) return
    const timer = setInterval(() => {
      setCarouselIndex((prev) => (prev + 1) % OUR_WORK_SLIDES.length)
    }, 3500)
    return () => clearInterval(timer)
  }, [carouselPaused])

  const visibleWorkCards = [
    OUR_WORK_SLIDES[carouselIndex % OUR_WORK_SLIDES.length],
    OUR_WORK_SLIDES[(carouselIndex + 1) % OUR_WORK_SLIDES.length],
    OUR_WORK_SLIDES[(carouselIndex + 2) % OUR_WORK_SLIDES.length],
    OUR_WORK_SLIDES[(carouselIndex + 3) % OUR_WORK_SLIDES.length],
  ]

  return (
    <div className="bg-[#334155] text-white">
      
      {/* ====================================================================
          1. CLEAN SERVICES HERO BANNER
         ==================================================================== */}
      <section className="py-10 sm:py-16">
        <div className="relative w-[95%] max-w-6xl mx-auto rounded-3xl overflow-hidden border border-white/10 bg-gradient-to-r from-[#334155] via-[#1E2533] to-[#334155] p-8 sm:p-14 flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl">
          
          <div className="space-y-4 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[#FEDA15] text-xs font-mono uppercase tracking-[0.22em]">
              <span>// 4D Growth Capabilities</span>
            </div>

            <h1 className="font-display text-4xl sm:text-6xl font-black uppercase tracking-tight text-white leading-tight">
              KPI KRAFT <span className="text-[#FEDA15]">EXPERTISE</span>
            </h1>

            <p className="text-sm sm:text-base text-slate-300 max-w-xl leading-relaxed">
              Ideas that spark. Narratives that resonate. Architected for measurable revenue and category dominance.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-2 text-xs font-mono text-slate-300">
              <span className="px-3 py-1 rounded-md bg-white/5 border border-white/10">
                ✦ 230+ Brands Scaled
              </span>
              <span className="px-3 py-1 rounded-md bg-white/5 border border-white/10">
                ✦ 4.8x Avg ROAS
              </span>
              <span className="px-3 py-1 rounded-md bg-[#FEDA15]/10 border border-[#FEDA15]/30 text-[#FEDA15]">
                ✦ #1 AI Search Prominence
              </span>
            </div>
          </div>

          {/* Clean Logo Brand Emblem */}
          <div className="relative shrink-0 flex items-center justify-center">
            <div className="w-36 h-36 sm:w-44 sm:h-44 rounded-full bg-gradient-to-br from-[#FEDA15] via-[#FFB800] to-[#FEDA15] p-1 shadow-[0_0_60px_rgba(254,218,21,0.25)] flex items-center justify-center">
              <div className="w-full h-full rounded-full bg-[#334155] flex flex-col items-center justify-center p-4">
                <Image
                  src="/images/logo.png"
                  alt="KPI Kraft Logo"
                  width={60}
                  height={60}
                  className="object-contain"
                  priority
                />
                <span className="font-display font-bold text-xs tracking-widest text-white uppercase mt-1">
                  KPI KRAFT
                </span>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ====================================================================
          2. CLEAN INTERACTIVE SERVICES SHOWCASE (Hover -> Separate Image)
         ==================================================================== */}
      <ServicesHoverShowcase />

      {/* ====================================================================
          3. CLEAN "OUR WORK" RECENT RESULTS CAROUSEL
         ==================================================================== */}
      <section
        onMouseEnter={() => setCarouselPaused(true)}
        onMouseLeave={() => setCarouselPaused(false)}
        className="py-20 border-t border-b border-white/10 overflow-hidden"
      >
        <div className="w-[95%] max-w-6xl mx-auto space-y-10">
          <div className="flex items-center justify-between flex-wrap gap-4 pb-4 border-b border-white/10">
            <div>
              <span className="text-xs font-mono uppercase tracking-[0.22em] text-[#FEDA15]">
                // Proven Delivery
              </span>
              <h2 className="font-display text-2xl sm:text-4xl font-extrabold uppercase tracking-tight text-white mt-1">
                Selected Work &amp; Results
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  setCarouselIndex(
                    (prev) => (prev - 1 + OUR_WORK_SLIDES.length) % OUR_WORK_SLIDES.length
                  )
                }
                aria-label="Previous work slide"
                className="w-10 h-10 rounded-full border border-white/15 hover:border-[#FEDA15] hover:text-[#FEDA15] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setCarouselIndex((prev) => (prev + 1) % OUR_WORK_SLIDES.length)
                }
                aria-label="Next work slide"
                className="w-10 h-10 rounded-full border border-white/15 hover:border-[#FEDA15] hover:text-[#FEDA15] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* 4 Clean Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {visibleWorkCards.map((card, i) => (
              <Link
                href="/case-studies"
                key={`${card.id}-${i}`}
                className={`group rounded-2xl border border-white/10 hover:border-[#FEDA15]/60 bg-gradient-to-br ${card.bg} p-6 flex flex-col justify-between min-h-[260px] transition-all duration-300 hover:-translate-y-1`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono text-slate-300 uppercase tracking-wider">
                    {card.category}
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-[#FEDA15] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>

                <div className="my-auto py-4">
                  <div className="text-2xl font-display font-black text-[#FEDA15]">
                    {card.metric}
                  </div>
                  <h3 className="mt-2 font-display text-sm font-bold text-white uppercase leading-snug">
                    {card.title}
                  </h3>
                </div>

                <div className="pt-3 border-t border-white/10 text-[10px] font-mono text-slate-400 flex items-center justify-between">
                  <span>RESULT 0{((carouselIndex + i) % OUR_WORK_SLIDES.length) + 1}</span>
                  <span className="text-[#FEDA15]">VIEW WIN →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

    </div>
  )
}
