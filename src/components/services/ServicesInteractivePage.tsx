'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Sparkles,
} from 'lucide-react'
import { ServicesHoverShowcase } from '@/components/services/ServicesHoverShowcase'
import { SpotlightCard } from '@/components/ui/SpotlightCard'
import { ScrollReveal } from '@/components/ui/ScrollReveal'
import { fetchServicesList } from '@/lib/strapi'
import { useStrapiData } from '@/lib/useStrapiData'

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
  image?: string
}

const CATEGORY_META: Record<
  string,
  {
    eyebrow: string
    headline: string
    accent: string
    description: string
    fallbackImage: string
  }
> = {
  '': {
    eyebrow: '4D Growth Capabilities',
    headline: 'KPI KRAFT',
    accent: 'EXPERTISE',
    description:
      'Ideas that spark. Narratives that resonate. Architected for measurable revenue and category dominance.',
    fallbackImage: '/images/services/cro.jpg',
  },
  SEO: {
    eyebrow: 'Search & AI Citation Architecture',
    headline: 'SEO &',
    accent: 'AI SEARCH',
    description:
      'Technical crawl excellence, schema entity graphs, and Generative AI visibility built to rank #1 across Google, ChatGPT, and Perplexity.',
    fallbackImage: '/images/services/seo.jpg',
  },
  'Digital Marketing': {
    eyebrow: 'Full-Funnel Acquisition & CRO',
    headline: 'DIGITAL',
    accent: 'MARKETING',
    description:
      'Conversion-engineered landing pages, B2B demand engines, and automated lifecycle revenue pipelines.',
    fallbackImage: '/images/services/cro.jpg',
  },
  'Brand Performance': {
    eyebrow: 'Algorithmic Paid Scaling',
    headline: 'BRAND',
    accent: 'PERFORMANCE',
    description:
      'Data-driven Google Ads, Meta CAPI, and omnichannel media buying scaled with strict ROAS and margin guardrails.',
    fallbackImage: '/images/services/ads.jpg',
  },
  'Social Media Marketing': {
    eyebrow: 'Organic Reach & Paid Social',
    headline: 'SOCIAL MEDIA',
    accent: 'MARKETING',
    description:
      'High-retention video reels, LinkedIn executive authority, and community-first creative engines engineered for conversion.',
    fallbackImage: '/images/services/social.jpg',
  },
  Consulting: {
    eyebrow: 'Executive Growth Advisory',
    headline: 'GROWTH',
    accent: 'CONSULTING',
    description:
      'Fractional CMO leadership, go-to-market positioning, and unit-economics diagnostics for ambitious scaling teams.',
    fallbackImage: '/images/services/web-dev.jpg',
  },
}

const OUR_WORK_SLIDES = [
  {
    id: 'work-1',
    title: 'WAVE AI — BENTO SAAS REBUILD',
    category: 'WEB DEVELOPMENT & AI SEO',
    metric: '+540% Organic Traffic',
    bg: 'from-[#283548] via-[#334155] to-[#1E293B]',
  },
  {
    id: 'work-2',
    title: 'KANGAROO CARE — OMNI DEMAND',
    category: 'PERFORMANCE MARKETING',
    metric: '4.9x Verified ROAS',
    bg: 'from-[#1E293B] via-[#334155] to-[#283548]',
  },
  {
    id: 'work-3',
    title: 'FINFLOW — TREASURY AUTHORITY',
    category: 'TECHNICAL SEO & CONTENT',
    metric: '420K+ Monthly Visits',
    bg: 'from-[#283548] via-[#1E293B] to-[#334155]',
  },
  {
    id: 'work-4',
    title: 'LANCER — TALENT CLOUD CRO',
    category: 'UI/UX & CONVERSION RATE',
    metric: '+280% Enterprise Signups',
    bg: 'from-[#334155] via-[#283548] to-[#1E293B]',
  },
  {
    id: 'work-5',
    title: 'TITAN — SOCIAL REELS ENGINE',
    category: 'SOCIAL MEDIA MARKETING',
    metric: '12.4M+ Organic Reach',
    bg: 'from-[#1E293B] via-[#283548] to-[#334155]',
  },
  {
    id: 'work-6',
    title: 'GOLDMAN — EXECUTIVE PR HUB',
    category: 'BRANDING & AUTHORITY',
    metric: '#1 Google AI Overview',
    bg: 'from-[#283548] via-[#334155] to-[#1E293B]',
  },
]

export function ServicesInteractivePage({
  services,
  selectedCategory,
  setSelectedCategory,
}: {
  services: ServiceItem[]
  selectedCategory: string
  setSelectedCategory: React.Dispatch<React.SetStateAction<string>>
}) {
  const liveServices = useStrapiData<ServiceItem[]>(fetchServicesList, services)
  const [carouselIndex, setCarouselIndex] = useState(0)
  const [carouselPaused, setCarouselPaused] = useState(false)

  // Filtered services for current tab/category
  const filteredServices = selectedCategory
    ? liveServices.filter(
        (s) => s.category.toLowerCase() === selectedCategory.toLowerCase()
      )
    : liveServices

  const [activeServiceSlug, setActiveServiceSlug] = useState<string>(
    filteredServices[0]?.slug || ''
  )

  useEffect(() => {
    if (
      filteredServices.length > 0 &&
      !filteredServices.some((s) => s.slug === activeServiceSlug)
    ) {
      setActiveServiceSlug(filteredServices[0].slug)
    }
  }, [filteredServices, activeServiceSlug])

  // Auto-advance work carousel every 3500ms
  useEffect(() => {
    if (carouselPaused) return
    const timer = setInterval(() => {
      setCarouselIndex((prev) => (prev + 1) % OUR_WORK_SLIDES.length)
    }, 3500)
    return () => clearInterval(timer)
  }, [carouselPaused])

  const categories = Array.from(
    new Set(liveServices.map((s) => s.category).filter(Boolean))
  )

  const heroMeta = CATEGORY_META[selectedCategory] || CATEGORY_META['']
  const activeService =
    filteredServices.find((s) => s.slug === activeServiceSlug) ||
    filteredServices[0]

  const visibleWorkCards = [
    OUR_WORK_SLIDES[carouselIndex % OUR_WORK_SLIDES.length],
    OUR_WORK_SLIDES[(carouselIndex + 1) % OUR_WORK_SLIDES.length],
    OUR_WORK_SLIDES[(carouselIndex + 2) % OUR_WORK_SLIDES.length],
    OUR_WORK_SLIDES[(carouselIndex + 3) % OUR_WORK_SLIDES.length],
  ]

  return (
    <div className="bg-[#334155] text-white">
      {/* ====================================================================
          1. CATEGORY-AWARE SERVICES HERO BANNER
         ==================================================================== */}
      <section className="pt-8 pb-10 sm:pt-12 sm:pb-12">
        <div className="relative w-[95%] max-w-6xl mx-auto rounded-3xl overflow-hidden border border-white/15 bg-gradient-to-br from-[#283548] via-[#334155] to-[#1E293B] p-8 sm:p-14 flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl">
          {/* Subtle dot grid texture */}
          <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:24px_24px] opacity-35 pointer-events-none" />
          <div className="absolute -right-24 -top-24 w-72 h-72 rounded-full bg-[#FEDA15]/10 blur-3xl pointer-events-none" />

          <div className="relative z-10 space-y-4 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/5 border border-white/10 text-[#FEDA15] text-xs font-mono uppercase tracking-[0.2em]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>// {heroMeta.eyebrow}</span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-white leading-[1.08]">
              {heroMeta.headline}{' '}
              <span className="text-[#FEDA15]">{heroMeta.accent}</span>
            </h1>

            <p className="text-sm sm:text-base text-slate-300 max-w-xl leading-relaxed">
              {heroMeta.description}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-2 text-xs font-mono text-slate-300">
              <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10">
                ✦ {filteredServices.length} Active Capabilities
              </span>
              <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10">
                ✦ 4.8x Avg ROAS
              </span>
              <span className="px-3 py-1 rounded-full bg-[#FEDA15]/15 border border-[#FEDA15]/35 text-[#FEDA15]">
                ✦ Live Strapi CMS Synced
              </span>
            </div>
          </div>

          {/* Animated Brand Medallion */}
          <div className="relative z-10 shrink-0 flex items-center justify-center">
            <div className="w-36 h-36 sm:w-44 sm:h-44 rounded-full bg-gradient-to-br from-[#FEDA15] via-[#FFB800] to-[#FEDA15] p-1 shadow-[0_0_60px_rgba(254,218,21,0.28)] flex items-center justify-center animate-float-gentle">
              <div className="w-full h-full rounded-full bg-[#283548] flex flex-col items-center justify-center p-4">
                <Image
                  src="/images/logo.png"
                  alt="KPI Kraft Logo"
                  width={56}
                  height={56}
                  className="object-contain animate-logo-grow"
                  priority
                />
                <span className="font-display font-bold text-xs tracking-widest text-white uppercase mt-1.5">
                  KPI KRAFT
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          2. CLEAN CENTERED CATEGORY FILTER BAR
         ==================================================================== */}
      <section className="pb-10">
        <div className="w-[95%] max-w-6xl mx-auto">
          <div className="flex flex-wrap items-center justify-between gap-4 p-2 rounded-2xl bg-[#283548]/80 border border-white/10 backdrop-blur-md">
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => setSelectedCategory('')}
                className={`px-4 py-2 rounded-xl text-xs font-display font-bold transition-all cursor-pointer ${
                  selectedCategory === ''
                    ? 'bg-[#FEDA15] text-[#334155] shadow-md'
                    : 'text-slate-300 hover:text-white hover:bg-white/5'
                }`}
              >
                All Services [{liveServices.length}]
              </button>

              {categories.map((cat) => {
                const count = liveServices.filter((s) => s.category === cat).length
                const isSelected =
                  selectedCategory.toLowerCase() === cat.toLowerCase()
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-4 py-2 rounded-xl text-xs font-display font-bold transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-[#FEDA15] text-[#334155] shadow-md'
                        : 'text-slate-300 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    {cat} [{count}]
                  </button>
                )
              })}
            </div>

            <Link
              href="/contact"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-display font-bold text-[#FEDA15] hover:bg-white/5 transition-colors"
            >
              <span>Request Custom Scope</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* ====================================================================
          3. INTERACTIVE FILTERED CAPABILITY EXPLORER (With Sticky Preview)
         ==================================================================== */}
      <section className="pb-20 sm:pb-24">
        <div className="w-[95%] max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Interactive Capability Cards */}
          <div className="lg:col-span-7 space-y-3.5">
            {filteredServices.map((service, idx) => {
              const isActive = activeService?.slug === service.slug
              let features: string[] = []
              try {
                features = JSON.parse(service.featuresJson)
              } catch {}

              return (
                <ScrollReveal key={service.slug} delayMs={idx * 60}>
                  <SpotlightCard
                    onMouseEnter={() => setActiveServiceSlug(service.slug)}
                    onClick={() => setActiveServiceSlug(service.slug)}
                    className={`rounded-2xl p-6 border cursor-pointer transition-all duration-300 ${
                      isActive
                        ? 'bg-[#283548] border-[#FEDA15] shadow-2xl'
                        : 'bg-[#283548]/45 border-white/10 hover:border-white/25'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="space-y-2 flex-1">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="font-mono text-xs font-bold text-[#FEDA15]">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <span className="px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-[10px] font-mono uppercase tracking-wider text-slate-300">
                            {service.category}
                          </span>
                          <span className="px-2.5 py-0.5 rounded-full bg-[#FEDA15]/15 text-[#FEDA15] text-[10px] font-mono font-bold">
                            {service.metricsBadge}
                          </span>
                        </div>

                        <h2
                          className={`font-display text-lg sm:text-xl font-bold transition-colors ${
                            isActive ? 'text-[#FEDA15]' : 'text-white'
                          }`}
                        >
                          {service.title}
                        </h2>

                        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                          {service.shortDesc}
                        </p>

                        {isActive && features.length > 0 && (
                          <div className="pt-3 mt-3 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-2 animate-fade-up">
                            {features.map((feat, fIdx) => (
                              <div
                                key={fIdx}
                                className="flex items-center gap-2 text-xs text-slate-200"
                              >
                                <CheckCircle2 className="w-3.5 h-3.5 text-[#FEDA15] shrink-0" />
                                <span>{feat}</span>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>

                      <div
                        className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 transition-all ${
                          isActive
                            ? 'bg-[#FEDA15] text-[#334155]'
                            : 'border border-white/15 text-slate-400'
                        }`}
                      >
                        <ArrowUpRight className="w-4 h-4" />
                      </div>
                    </div>
                  </SpotlightCard>
                </ScrollReveal>
              )
            })}
          </div>

          {/* Right: Sticky Live Preview Card for Active Filtered Service */}
          {activeService && (
            <div className="lg:col-span-5 lg:sticky lg:top-24">
              <div
                key={activeService.slug}
                className="rounded-3xl overflow-hidden border border-white/15 bg-[#283548] shadow-2xl animate-fade-up"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#1E293B]">
                  <Image
                    src={activeService.image || heroMeta.fallbackImage}
                    alt={activeService.title}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#283548] via-transparent to-transparent" />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 rounded-full bg-[#334155]/90 backdrop-blur-md border border-white/15 text-[10px] font-mono uppercase tracking-wider text-[#FEDA15]">
                      {activeService.category}
                    </span>
                  </div>
                </div>

                <div className="p-6 sm:p-8 space-y-5">
                  <div>
                    <div className="text-xs font-mono uppercase tracking-wider text-[#FEDA15]">
                      // Verified Benchmark: {activeService.metricsBadge}
                    </div>
                    <h3 className="font-display text-2xl font-bold text-white mt-1.5">
                      {activeService.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mt-2">
                      {activeService.content}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-4">
                    <Link
                      href="/contact"
                      className="btn-sheen inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#FEDA15] hover:bg-[#FFB800] text-[#334155] font-display font-extrabold text-xs uppercase tracking-wider shadow-lg transition-all"
                    >
                      <span>Start This Sprint</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                    <Link
                      href="/pricing"
                      className="text-xs font-display font-bold text-slate-300 hover:text-[#FEDA15] transition-colors"
                    >
                      View Retainers →
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* On the main Overview page, also include the signature 6-pillar cross-fade stage */}
      {selectedCategory === '' && <ServicesHoverShowcase />}

      {/* ====================================================================
          4. CLEAN "OUR WORK" RECENT RESULTS CAROUSEL
         ==================================================================== */}
      <section
        onMouseEnter={() => setCarouselPaused(true)}
        onMouseLeave={() => setCarouselPaused(false)}
        className="py-20 border-t border-b border-white/10 bg-[#283548]/50 overflow-hidden"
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
                    (prev) =>
                      (prev - 1 + OUR_WORK_SLIDES.length) %
                      OUR_WORK_SLIDES.length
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

          {/* 4 Unique Elevated Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {visibleWorkCards.map((card, i) => (
              <Link
                href="/case-studies"
                key={`${card.id}-${i}`}
                className={`group relative rounded-2xl border border-white/10 hover:border-[#FEDA15]/70 bg-gradient-to-br ${card.bg} p-6 flex flex-col justify-between min-h-[260px] transition-all duration-300 hover:-translate-y-1.5 shadow-xl overflow-hidden`}
              >
                {/* Animated Top Accent Line */}
                <span className="absolute top-0 left-0 right-0 h-[3px] bg-[#FEDA15] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />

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
                  <span>
                    RESULT 0{((carouselIndex + i) % OUR_WORK_SLIDES.length) + 1}
                  </span>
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
