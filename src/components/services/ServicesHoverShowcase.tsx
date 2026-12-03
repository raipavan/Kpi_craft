'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { fetchHoverServices } from '@/lib/strapi'
import { useStrapiData } from '@/lib/useStrapiData'

export interface CoreServiceItem {
  id: string
  slug: string
  num: string
  title: string
  shortDesc: string
  tags: string[]
  metric: string
  metricLabel: string
  image: string
  category: string
}

export const CORE_SERVICES: CoreServiceItem[] = [
  {
    id: 'seo',
    slug: 'technical-ai-seo',
    num: '01',
    title: 'Technical & AI SEO',
    shortDesc: 'Turn search rankings into qualified pipeline, dominating Google AI Overviews, Gemini and algorithmic indexing.',
    tags: ['Core Web Vitals', 'AI Overview Schema', 'Entity Authority', 'Digital PR'],
    metric: '+540%',
    metricLabel: 'Organic Traffic Lift',
    image: '/images/services/seo.jpg',
    category: 'SEO',
  },
  {
    id: 'ai-seo',
    slug: 'technical-ai-seo',
    num: '02',
    title: 'Generative AI SEO (GEO & AEO)',
    shortDesc: 'Get cited as the canonical authority in Google AI Overviews, ChatGPT, Gemini, and Perplexity answers.',
    tags: ['LLM Citation Engineering', 'Knowledge Graph Authority', 'Perplexity Prominence'],
    metric: '#1 Cited',
    metricLabel: 'In Google AI Overviews',
    image: '/images/services/ai-seo.jpg',
    category: 'SEO',
  },
  {
    id: 'cro',
    slug: 'conversion-rate-optimization',
    num: '03',
    title: 'Conversion Rate Optimization (CRO)',
    shortDesc: 'Turn more of the visitors you already have into high-value leads and pipeline with data-engineered micro-funnels.',
    tags: ['A/B Testing & Heatmaps', 'Landing Page Funnel UX', 'Revenue Experiments'],
    metric: '+308%',
    metricLabel: 'Verified Conversion Lift',
    image: '/images/services/cro.jpg', // Exact photo from user reference
    category: 'Digital Marketing',
  },
  {
    id: 'ads',
    slug: 'performance-paid-media',
    num: '04',
    title: 'Performance Paid Search & Ads',
    shortDesc: 'Disciplined ROAS scaling across Google Ads, Meta CAPI, YouTube, and LinkedIn with algorithmic bidding.',
    tags: ['Algorithmic Bidding', 'High-Intent Search', 'Omnichannel Retargeting'],
    metric: '4.8x',
    metricLabel: 'Average ROAS Scaled',
    image: '/images/services/ads.jpg',
    category: 'Brand Performance',
  },
  {
    id: 'web-dev',
    slug: 'conversion-rate-optimization',
    num: '05',
    title: 'Bento Web Design & Engineering',
    shortDesc: 'Fast, mobile-first, schema-ready websites and landing pages built to convert with sub-second Next.js edge speed.',
    tags: ['Bento Grid UI', 'Next.js 15 Edge SSR', 'Mobile-First Fluid Layouts'],
    metric: '0.6s',
    metricLabel: 'Average Page Load',
    image: '/images/services/web-dev.jpg',
    category: 'Digital Marketing',
  },
  {
    id: 'social-pr',
    slug: 'b2b-content-velocity-engine',
    num: '06',
    title: 'Authority Content & Brand PR',
    shortDesc: 'Founder-led thought leadership, viral short-form video reels, and tier-1 media placements engineered for retention.',
    tags: ['Founder Thought Leadership', 'Short-Form Reels', 'Tier-1 Media Placements'],
    metric: '12.4M+',
    metricLabel: 'Annual Brand Impressions',
    image: '/images/services/social.jpg',
    category: 'Digital Marketing',
  },
]

export function ServicesHoverShowcase() {
  const servicesList = useStrapiData(fetchHoverServices, CORE_SERVICES)
  const [activeId, setActiveId] = useState<string>('cro')
  const [isPaused, setIsPaused] = useState(false)

  // Ensure activeId stays valid when live Strapi documentIds arrive
  useEffect(() => {
    if (servicesList.length > 0 && !servicesList.some((s) => s.id === activeId)) {
      const croMatch = servicesList.find((s) => s.slug.includes('conversion') || s.num === '03')
      setActiveId((croMatch || servicesList[0]).id)
    }
  }, [servicesList, activeId])

  // Auto-move rotation through disciplines every 3.2s when not hovered
  useEffect(() => {
    if (isPaused || servicesList.length === 0) return
    const timer = setInterval(() => {
      setActiveId((prev) => {
        const idx = servicesList.findIndex((s) => s.id === prev)
        return servicesList[(idx + 1) % servicesList.length].id
      })
    }, 3200)
    return () => clearInterval(timer)
  }, [isPaused, servicesList])

  return (
    <section
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative w-full py-16 sm:py-24 bg-[#334155] text-white overflow-hidden"
    >
      <div className="relative w-[95%] max-w-6xl mx-auto space-y-12">
        
        {/* Clean Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-6 border-b border-white/10">
          <div className="space-y-2 max-w-2xl">
            <span className="text-xs font-mono uppercase tracking-[0.22em] text-[#FEDA15]">
              // Core Capabilities
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold uppercase tracking-tight text-white leading-tight">
              Everything You Need to Grow,{' '}
              <span className="text-[#FEDA15]">Under One Roof</span>
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-300 max-w-md leading-relaxed">
            Hover over any discipline to preview its live deliverable and verified client outcome.
          </p>
        </div>

        {/* Clean 2-Column Split: Services List (Left) + Pinned Preview (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* LEFT: 6 Clean Service Cards */}
          <div className="lg:col-span-7 space-y-2.5">
            {servicesList.map((service) => {
              const isActive = activeId === service.id

              return (
                <div
                  key={service.id}
                  onMouseEnter={() => setActiveId(service.id)}
                  onClick={() => setActiveId(service.id)}
                  className={`group relative rounded-2xl p-5 sm:p-6 transition-all duration-200 cursor-pointer border ${
                    isActive
                      ? 'bg-white/[0.04] border-[#FEDA15]/70 shadow-xl'
                      : 'bg-transparent border-white/5 hover:border-white/20 hover:bg-white/[0.02]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-1.5 flex-1">
                      <div className="flex items-center gap-2.5">
                        <span className="font-mono text-xs font-bold text-[#FEDA15]">
                          {service.num}
                        </span>
                        <h3
                          className={`font-display text-lg sm:text-xl font-bold transition-colors ${
                            isActive ? 'text-white' : 'text-slate-200 group-hover:text-white'
                          }`}
                        >
                          {service.title}
                        </h3>
                      </div>

                      <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                        {service.shortDesc}
                      </p>

                      {/* Clean Tags on Active */}
                      {isActive && (
                        <div className="flex flex-wrap items-center gap-1.5 pt-2">
                          {service.tags.map((tag, i) => (
                            <span
                              key={i}
                              className="px-2.5 py-0.5 rounded-md bg-white/5 border border-white/10 text-[#FEDA15] text-[11px] font-mono"
                            >
                              ✦ {tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Clean Action Icon */}
                    <div className="shrink-0 pt-0.5">
                      <div
                        className={`w-9 h-9 rounded-full flex items-center justify-center transition-all ${
                          isActive
                            ? 'bg-[#FEDA15] text-[#334155]'
                            : 'border border-white/15 text-slate-400 group-hover:border-white/30 group-hover:text-white'
                        }`}
                      >
                        <ArrowRight className="w-4 h-4" />
                      </div>
                    </div>
                  </div>

                  {/* Mobile Preview Image */}
                  <div className="lg:hidden mt-4">
                    {isActive && (
                      <div className="relative w-full h-52 rounded-xl overflow-hidden border border-white/10">
                        <Image
                          src={service.image}
                          alt={service.title}
                          fill
                          className="object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#334155]/80 to-transparent flex items-end p-4">
                          <span className="text-xs font-display font-bold text-[#FEDA15]">
                            {service.metric} — {service.metricLabel}
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )
            })}
          </div>

          {/* RIGHT: Clean Sticky Preview Card */}
          <div className="hidden lg:block lg:col-span-5 sticky top-28">
            <div className="relative w-full max-w-[520px] mx-auto rounded-3xl overflow-hidden shadow-2xl border border-white/15 aspect-[4/3] bg-[#334155]/60">
              {servicesList.map((service) => {
                const isSelected = activeId === service.id

                return (
                  <div
                    key={service.id}
                    className={`absolute inset-0 transition-opacity duration-300 ease-out ${
                      isSelected
                        ? 'opacity-100 z-10 pointer-events-auto'
                        : 'opacity-0 z-0 pointer-events-none'
                    }`}
                  >
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      priority={service.id === 'cro'}
                      className="object-cover object-center"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-[#334155] via-[#334155]/25 to-[#334155]/20" />

                    {/* Bottom Clean Glass Details */}
                    <div className="absolute bottom-5 left-5 right-5 p-5 rounded-2xl bg-[#334155]/90 backdrop-blur-md border border-white/15 flex items-center justify-between gap-4">
                      <div>
                        <div className="text-[11px] font-mono text-[#FEDA15] uppercase tracking-wider">
                          {service.title}
                        </div>
                        <div className="text-xl font-display font-bold text-white mt-0.5">
                          {service.metric}{' '}
                          <span className="text-xs font-normal text-slate-300">
                            {service.metricLabel}
                          </span>
                        </div>
                      </div>

                      <Link
                        href="/contact"
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#FEDA15] hover:bg-[#FFB800] text-[#334155] font-display font-bold text-xs uppercase tracking-wider transition-colors shrink-0"
                      >
                        <span>Inquire</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

        </div>

      </div>
    </section>
  )
}
