'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react'
import { ServicesHoverShowcase } from '@/components/services/ServicesHoverShowcase'
import { ArrowLink, SectionShell, Tag } from '@/components/ui/SectionShell'
import { fetchServicesList, type PageSeoData } from '@/lib/strapi'
import { serviceHref } from '@/lib/services'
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

interface CategoryMeta {
  /** Practice number, kept in sync with the Navbar Expertise mega-menu. */
  index: string
  eyebrow: string
  headline: string
  /** Set in the single italic editorial voice the page is allowed. */
  accent: string
  description: string
  fallbackImage: string
}

const CATEGORY_META: Record<string, CategoryMeta> = {
  '': {
    index: '00',
    eyebrow: '4D Growth Capabilities',
    headline: 'KPI KRAFT',
    accent: 'expertise',
    description:
      'Ideas that spark, narratives that resonate — architected for measurable revenue and category dominance across five connected practices.',
    fallbackImage: '/images/services/cro.jpg',
  },
  SEO: {
    index: '05',
    eyebrow: 'Search & AI Citation Architecture',
    headline: 'SEO &',
    accent: 'AI search',
    description:
      'Technical crawl excellence, schema entity graphs and Generative AI visibility built to rank first across Google, ChatGPT and Perplexity.',
    fallbackImage: '/images/services/seo.jpg',
  },
  'Digital Marketing': {
    index: '01',
    eyebrow: 'Full-Funnel Acquisition & CRO',
    headline: 'DIGITAL',
    accent: 'marketing',
    description:
      'Conversion-engineered landing pages, B2B demand engines and automated lifecycle revenue pipelines.',
    fallbackImage: '/images/services/cro.jpg',
  },
  'Brand Performance': {
    index: '02',
    eyebrow: 'Algorithmic Paid Scaling',
    headline: 'BRAND',
    accent: 'performance',
    description:
      'Data-driven Google Ads, Meta CAPI and omnichannel media buying scaled with strict ROAS and margin guardrails.',
    fallbackImage: '/images/services/ads.jpg',
  },
  'Social Media Marketing': {
    index: '03',
    eyebrow: 'Organic Reach & Paid Social',
    headline: 'SOCIAL MEDIA',
    accent: 'marketing',
    description:
      'High-retention video reels, LinkedIn executive authority and community-first creative engines engineered for conversion.',
    fallbackImage: '/images/services/social.jpg',
  },
  Consulting: {
    index: '04',
    eyebrow: 'Executive Growth Advisory',
    headline: 'GROWTH',
    accent: 'consulting',
    description:
      'Fractional CMO leadership, go-to-market positioning and unit-economics diagnostics for ambitious scaling teams.',
    fallbackImage: '/images/services/web-dev.jpg',
  },
}

/** Every practice route the Navbar mega-menu points at — kept linkable here too. */
const PRACTICE_ROUTES = [
  { num: '01', label: 'Digital Marketing', href: '/services/digital-marketing' },
  { num: '02', label: 'Brand Performance', href: '/services/brand-performance' },
  { num: '03', label: 'Social Media Marketing', href: '/services/social-media-marketing' },
  { num: '04', label: 'Consulting', href: '/services/consulting' },
  { num: '05', label: 'SEO', href: '/services/seo' },
]

const OUR_WORK_SLIDES = [
  {
    id: 'work-1',
    title: 'Wave AI — bento SaaS rebuild',
    category: 'Web development & AI SEO',
    metric: '+540%',
    metricLabel: 'Organic traffic',
  },
  {
    id: 'work-2',
    title: 'Kangaroo Care — omni demand',
    category: 'Performance marketing',
    metric: '4.9x',
    metricLabel: 'Verified ROAS',
  },
  {
    id: 'work-3',
    title: 'FinFlow — treasury authority',
    category: 'Technical SEO & content',
    metric: '420K+',
    metricLabel: 'Monthly visits',
  },
  {
    id: 'work-4',
    title: 'Lancer — talent cloud CRO',
    category: 'UI/UX & conversion rate',
    metric: '+280%',
    metricLabel: 'Enterprise signups',
  },
  {
    id: 'work-5',
    title: 'Titan — social reels engine',
    category: 'Social media marketing',
    metric: '12.4M+',
    metricLabel: 'Organic reach',
  },
  {
    id: 'work-6',
    title: 'Goldman — executive PR hub',
    category: 'Branding & authority',
    metric: '#1',
    metricLabel: 'Google AI Overview',
  },
]

const parseFeatures = (featuresJson: string): string[] => {
  try {
    const parsed = JSON.parse(featuresJson)
    return Array.isArray(parsed) ? parsed.filter((f) => typeof f === 'string') : []
  } catch {
    return []
  }
}

export function ServicesInteractivePage({
  services,
  selectedCategory,
  setSelectedCategory,
  h1Override,
  pageContent,
}: {
  services: ServiceItem[]
  selectedCategory: string
  setSelectedCategory: React.Dispatch<React.SetStateAction<string>>
  h1Override?: string
  pageContent?: PageSeoData
}) {
  const liveServices = useStrapiData<ServiceItem[]>(fetchServicesList, services)
  const [carouselIndex, setCarouselIndex] = useState(0)
  const [carouselPaused, setCarouselPaused] = useState(false)

  // Filtered services for current tab/category
  const filteredServices = selectedCategory
    ? liveServices.filter((s) => s.category.toLowerCase() === selectedCategory.toLowerCase())
    : liveServices

  const [activeServiceSlug, setActiveServiceSlug] = useState<string>(filteredServices[0]?.slug || '')

  useEffect(() => {
    if (
      filteredServices.length > 0 &&
      !filteredServices.some((s) => s.slug === activeServiceSlug)
    ) {
      setActiveServiceSlug(filteredServices[0].slug)
    }
  }, [filteredServices, activeServiceSlug])

  // Auto-advance the results carousel every 3500ms unless hovered
  useEffect(() => {
    if (carouselPaused) return
    const timer = setInterval(() => {
      setCarouselIndex((prev) => (prev + 1) % OUR_WORK_SLIDES.length)
    }, 3500)
    return () => clearInterval(timer)
  }, [carouselPaused])

  const categories = Array.from(new Set(liveServices.map((s) => s.category).filter(Boolean)))

  const heroMeta = CATEGORY_META[selectedCategory] || CATEGORY_META['']
  const activeService =
    filteredServices.find((s) => s.slug === activeServiceSlug) || filteredServices[0]

  const visibleWorkCards = [0, 1, 2, 3].map(
    (offset) => OUR_WORK_SLIDES[(carouselIndex + offset) % OUR_WORK_SLIDES.length]
  )

  const stepStyle = (ms: number) =>
    ({ style: { '--d': `${ms}ms` } } as React.HTMLAttributes<HTMLElement>)

  const hero = pageContent?.hero
  const hasCustomPracticeHero = Boolean(hero && pageContent?.pageKey !== 'services')

  return (
    <div className="bg-paper text-ink-700">
      {/* ====================================================================
          1. CATEGORY-AWARE DOSSIER HERO
         ==================================================================== */}
      <section className="surface-paper">
        <div className="mx-auto w-full max-w-measure px-5 pb-16 pt-12 sm:px-8 sm:pt-16 lg:pb-24">
          <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
            <div {...stepStyle(0)} className="reveal lg:col-span-8">
              <div className="flex items-baseline gap-4">
                <span className="t-index text-[2.25rem] leading-none sm:text-[2.75rem]">
                  {(hasCustomPracticeHero && hero?.badgeText) || heroMeta.index}
                </span>
                <span className="t-label pt-1">
                  {(hasCustomPracticeHero && hero?.eyebrow) || heroMeta.eyebrow}
                </span>
              </div>
              {/* 2px signal mark — plain height utility, not .rule, so the colour holds */}
              <span aria-hidden className="rule-draw mt-6 block h-[2px] w-16 origin-left bg-signal" />

              <h1 className="t-display mt-8 text-[2.5rem] leading-[0.98] sm:text-[3.75rem] lg:text-[4.5rem]">
                {h1Override || (hasCustomPracticeHero && hero?.headline) ? (
                  h1Override || hero?.headline
                ) : (
                  <>
                    {heroMeta.headline} <span className="t-editorial text-ink-500">{heroMeta.accent}</span>
                  </>
                )}
              </h1>

              <p className="t-body mt-6 text-base">
                {(hasCustomPracticeHero && hero?.subheadline) || heroMeta.description}
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-x-4 gap-y-3">
                <Link
                  href={(hasCustomPracticeHero && hero?.primaryCtaUrl) || '/contact'}
                  className="btn btn-ink focus-ring"
                >
                  <span>{(hasCustomPracticeHero && hero?.primaryCtaLabel) || 'Book a 4D growth audit'}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <ArrowLink href="/pricing">Compare retainers</ArrowLink>
              </div>
            </div>

            {/* Fact plate — hairlines instead of a shadowed card */}
            <div {...stepStyle(120)} className="reveal lg:col-span-4">
              {hasCustomPracticeHero && hero?.heroImage && (
                <div className="mb-4 overflow-hidden border border-line-strong">
                  <Image
                    src={hero.heroImage}
                    alt={hero.headline || heroMeta.eyebrow}
                    width={800}
                    height={520}
                    className="h-48 w-full object-cover"
                    sizes="(min-width: 1024px) 30vw, 92vw"
                  />
                </div>
              )}
              <div className="border border-line-strong">
                <div className="flex items-center justify-between gap-4 border-b border-line px-5 py-4">
                  <span className="t-label">KPI Kraft</span>
                  <Image
                    src="/images/logo.png"
                    alt="KPI Kraft logo"
                    width={30}
                    height={30}
                    className="h-[30px] w-[30px] object-contain"
                    priority
                  />
                </div>

                <dl className="divide-y divide-line">
                  <div className="flex items-baseline justify-between gap-4 px-5 py-4">
                    <dt className="text-sm text-ink-500">Capabilities in scope</dt>
                    <dd className="t-num font-display text-2xl font-extrabold text-ink-900">
                      {String(filteredServices.length).padStart(2, '0')}
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-4 px-5 py-4">
                    <dt className="text-sm text-ink-500">Average ROAS scaled</dt>
                    <dd className="t-num font-display text-2xl font-extrabold text-ink-900">4.8x</dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-4 px-5 py-4">
                    <dt className="text-sm text-ink-500">Live CMS sync</dt>
                    <dd>
                      <Tag>Strapi fed</Tag>
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          2. PRACTICE FILTER BAR
         ==================================================================== */}
      <section className="surface-tint border-t border-line">
        <div className="mx-auto w-full max-w-measure px-5 sm:px-8">
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 pt-8">
            <span className="t-label">Filter by practice</span>
            <span className="t-num text-xs font-semibold text-ink-400">
              {liveServices.length} capabilities indexed
            </span>
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-x-6 border-b border-line sm:gap-x-9">
            <button
              type="button"
              onClick={() => setSelectedCategory('')}
              aria-pressed={selectedCategory === ''}
              className={`focus-ring group relative -mb-px inline-flex items-baseline gap-1.5 py-3 font-display text-xs font-bold uppercase tracking-[0.08em] transition-colors duration-300 ease-editorial ${
                selectedCategory === '' ? 'text-ink-900' : 'text-ink-500 hover:text-ink-900'
              }`}
            >
              <span>All services</span>
              <span className="t-num text-[0.625rem] font-bold text-ink-400">
                {String(liveServices.length).padStart(2, '0')}
              </span>
              <span
                aria-hidden
                className={`absolute inset-x-0 bottom-0 h-[2px] origin-center bg-signal transition-transform duration-300 ease-editorial ${
                  selectedCategory === '' ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                }`}
              />
            </button>

            {categories.map((cat) => {
              const count = liveServices.filter((s) => s.category === cat).length
              const isSelected = selectedCategory.toLowerCase() === cat.toLowerCase()
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  aria-pressed={isSelected}
                  className={`focus-ring group relative -mb-px inline-flex items-baseline gap-1.5 py-3 font-display text-xs font-bold uppercase tracking-[0.08em] transition-colors duration-300 ease-editorial ${
                    isSelected ? 'text-ink-900' : 'text-ink-500 hover:text-ink-900'
                  }`}
                >
                  <span>{cat}</span>
                  <span className="t-num text-[0.625rem] font-bold text-ink-400">
                    {String(count).padStart(2, '0')}
                  </span>
                  <span
                    aria-hidden
                    className={`absolute inset-x-0 bottom-0 h-[2px] origin-center bg-signal transition-transform duration-300 ease-editorial ${
                      isSelected ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                </button>
              )
            })}
          </div>

          <div className="flex items-center justify-between gap-4 pb-8 pt-5">
            <p className="text-xs text-ink-500">
              Showing <span className="t-num font-bold text-ink-900">{filteredServices.length}</span>{' '}
              {selectedCategory ? selectedCategory.toLowerCase() : 'cross-practice'} capabilities.
            </p>
            <ArrowLink href="/contact" className="hidden sm:inline-flex">
              Request custom scope
            </ArrowLink>
          </div>
        </div>
      </section>

      {/* ====================================================================
          3. CAPABILITY INDEX + PINNED BRIEF
         ==================================================================== */}
      <SectionShell
        index="01"
        label="Capability index"
        tone="paper"
        title="Every discipline, listed and legible"
        lede="Hover or tab a row to preview its deliverables and the benchmark attached to it. Open a row for the full service brief — scope, cadence and what gets signed off."
      >
        {filteredServices.length === 0 ? (
          <p className="border border-line-strong px-5 py-8 text-sm text-ink-500">
            No capabilities are published for this practice yet.{' '}
            <Link
              href="/services"
              className="focus-ring font-display text-xs font-bold uppercase tracking-[0.08em] text-ink-900 underline decoration-signal underline-offset-4"
            >
              Browse all services
            </Link>
            .
          </p>
        ) : (
          <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
            {/* LEFT — hairline rows */}
            <ol className="divide-y divide-line border-y border-line lg:col-span-7">
              {filteredServices.map((service, idx) => {
                const isActive = activeService?.slug === service.slug
                const features = parseFeatures(service.featuresJson)

                return (
                  <li key={service.slug}>
                    <Link
                      href={serviceHref(service)}
                      onMouseEnter={() => setActiveServiceSlug(service.slug)}
                      onFocus={() => setActiveServiceSlug(service.slug)}
                      className={`focus-ring group block w-full border-l-2 py-6 pl-4 pr-1 text-left transition-colors duration-300 ease-editorial sm:pl-5 ${
                        isActive
                          ? 'border-signal bg-paper-2'
                          : 'border-transparent hover:border-line-strong hover:bg-paper-2'
                      }`}
                    >
                      <div className="flex items-baseline justify-between gap-4">
                        <span className="flex items-baseline gap-3">
                          <span
                            className={`t-num font-display text-xs font-bold transition-colors duration-300 ease-editorial ${
                              isActive ? 'text-ink-900' : 'text-ink-400'
                            }`}
                          >
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <span className="t-label text-[0.625rem]">{service.category}</span>
                        </span>
                        <span className="t-num shrink-0 border border-line-strong px-2 py-0.5 text-[0.6875rem] font-bold text-ink-900">
                          {service.metricsBadge}
                        </span>
                      </div>

                      <h3
                        className={`mt-3 font-display text-lg font-bold leading-snug transition-colors duration-300 ease-editorial sm:text-xl ${
                          isActive ? 'text-ink-900' : 'text-ink-700 group-hover:text-ink-900'
                        }`}
                      >
                        {service.title}
                      </h3>

                      <p className="mt-2 text-sm leading-relaxed text-ink-500">{service.shortDesc}</p>

                      {isActive && features.length > 0 && (
                        <ul className="mt-5 grid animate-fade-up gap-2.5 sm:grid-cols-2">
                          {features.map((feat, fIdx) => (
                            <li key={`${service.slug}-${fIdx}`} className="flex items-start gap-2.5">
                              <span
                                aria-hidden
                                className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center border border-line-strong"
                              >
                                <Check className="h-3 w-3 text-ink-900" />
                              </span>
                              <span className="text-sm leading-snug text-ink-700">{feat}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      <span className="mt-4 inline-flex items-center gap-2 font-display text-[0.6875rem] font-bold uppercase tracking-[0.14em] text-ink-500 transition-colors group-hover:text-ink-900">
                        Open service brief
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 ease-editorial group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </span>
                    </Link>
                  </li>
                )
              })}
            </ol>

            {/* RIGHT — pinned brief for the active capability */}
            {activeService && (
              <div className="lg:col-span-5 lg:sticky lg:top-24">
                <div
                  key={activeService.slug}
                  className="animate-fade-up border border-line-strong"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-line bg-paper-3">
                    <Image
                      src={activeService.image || heroMeta.fallbackImage}
                      alt={activeService.title}
                      fill
                      sizes="(min-width: 1024px) 380px, 100vw"
                      className="object-cover"
                    />
                    <span className="absolute left-4 top-4 border border-line-strong bg-paper px-2.5 py-1 text-[0.625rem] font-bold uppercase tracking-[0.14em] text-ink-700">
                      {activeService.category}
                    </span>
                  </div>

                  <div className="px-5 py-6 sm:px-6">
                    <span className="t-label">Verified benchmark</span>
                    <p className="t-num mt-2 font-display text-2xl font-extrabold leading-tight text-ink-900">
                      {activeService.metricsBadge}
                    </p>
                    <h4 className="mt-4 font-display text-base font-bold text-ink-900">
                      {activeService.title}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-ink-500">{activeService.content}</p>

                    <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-line pt-5">
                      <Link href="/contact" className="btn btn-ghost focus-ring">
                        <span>Start this sprint</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                      <ArrowLink href="/pricing">View retainers</ArrowLink>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Adjacent practices — the five category routes stay crawlable */}
        <nav aria-label="Related practices" className="mt-14 border-t border-line pt-8 lg:mt-16">
          <span className="t-label">Adjacent practices</span>
          <ul className="mt-4 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
            {PRACTICE_ROUTES.filter((route) => route.label !== selectedCategory).map((route) => (
              <li key={route.href} className="border-b border-line">
                <Link
                  href={route.href}
                  className="focus-ring group flex items-baseline gap-3 py-3.5 transition-colors"
                >
                  <span className="t-num font-display text-[0.6875rem] font-bold text-ink-400 transition-colors group-hover:text-ink-900">
                    {route.num}
                  </span>
                  <span className="flex-1 font-display text-sm font-bold text-ink-700 transition-colors group-hover:text-ink-900">
                    {route.label}
                  </span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-ink-400 transition-transform duration-300 ease-editorial group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink-900" />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </SectionShell>

      {/* On the Overview page only, the signature 6-pillar cross-fade stage */}
      {selectedCategory === '' && <ServicesHoverShowcase />}

      {/* ====================================================================
          4. SELECTED RESULTS CAROUSEL
         ==================================================================== */}
      <SectionShell
        index="02"
        label="Selected work"
        tone="tint"
        title="Proof before promises"
        lede="Six engagements, six measured outcomes. Every figure below is pulled from a client account, not a pitch deck."
        aside={<ArrowLink href="/case-studies">All case studies</ArrowLink>}
      >
        <div
          onMouseEnter={() => setCarouselPaused(true)}
          onMouseLeave={() => setCarouselPaused(false)}
        >
          <div className="flex items-center justify-between gap-4 border-b border-line pb-5">
            <div className="flex items-baseline gap-3">
              <span className="t-num font-display text-sm font-bold text-ink-900">
                {String(carouselIndex + 1).padStart(2, '0')}
              </span>
              <span className="text-xs text-ink-500">of</span>
              <span className="t-num font-display text-sm font-bold text-ink-400">
                {String(OUR_WORK_SLIDES.length).padStart(2, '0')}
              </span>
            </div>

            <div className="flex items-center gap-2">
              {OUR_WORK_SLIDES.map((slide, i) => (
                <span
                  key={`dot-${slide.id}`}
                  aria-hidden
                  className={`h-1.5 w-1.5 transition-colors duration-300 ease-editorial ${
                    i === carouselIndex ? 'bg-signal' : 'bg-line-strong'
                  }`}
                />
              ))}
              <button
                type="button"
                onClick={() =>
                  setCarouselIndex(
                    (prev) => (prev - 1 + OUR_WORK_SLIDES.length) % OUR_WORK_SLIDES.length
                  )
                }
                aria-label="Previous result"
                className="focus-ring flex h-11 w-11 items-center justify-center border border-line-strong text-ink-900 transition-colors duration-300 ease-editorial hover:border-ink-900"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setCarouselIndex((prev) => (prev + 1) % OUR_WORK_SLIDES.length)}
                aria-label="Next result"
                className="focus-ring flex h-11 w-11 items-center justify-center border border-line-strong text-ink-900 transition-colors duration-300 ease-editorial hover:border-ink-900"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <ul className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {visibleWorkCards.map((card, i) => (
              <li key={`${card.id}-${i}`} className="h-full">
                <Link
                  href="/case-studies"
                  className="focus-ring group relative flex h-full flex-col justify-between overflow-hidden border border-line bg-paper p-5 transition-all duration-300 ease-editorial hover:-translate-y-1 hover:border-ink-900 sm:p-6"
                >
                  <span
                    aria-hidden
                    className="absolute left-0 top-0 h-[2px] w-full origin-left scale-x-0 bg-signal transition-transform duration-300 ease-editorial group-hover:scale-x-100"
                  />

                  <div className="flex items-start justify-between gap-3">
                    <span className="t-label text-[0.625rem] leading-snug">{card.category}</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-ink-400 transition-transform duration-300 ease-editorial group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink-900" />
                  </div>

                  <div className="my-6">
                    <div className="t-num t-display text-[2rem] leading-none">{card.metric}</div>
                    <h3 className="mt-3 font-display text-sm font-bold uppercase leading-snug tracking-wide text-ink-700">
                      {card.title}
                    </h3>
                    <p className="mt-2 text-sm text-ink-500">{card.metricLabel}</p>
                  </div>

                  <div className="flex items-center justify-between gap-3 border-t border-line pt-3">
                    <span className="t-num text-[0.6875rem] font-bold uppercase tracking-[0.14em] text-ink-400">
                      Result {String((carouselIndex + i) % OUR_WORK_SLIDES.length).padStart(2, '0')}
                    </span>
                    <span className="font-display text-[0.6875rem] font-bold uppercase tracking-[0.14em] text-ink-900">
                      View win
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </SectionShell>

      {/* ====================================================================
          5. NEXT STEP
         ==================================================================== */}
      <SectionShell
        index="03"
        label="Next step"
        tone="paper"
        title="Which practice owns your bottleneck?"
        lede="Forty-five minutes with our principal SEO, media and conversion architects. You leave with a prioritised fix list — whether or not you hire us."
      >
        <div className="grid gap-8 border-t border-line pt-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-4">
              <Link href="/contact" className="btn btn-signal focus-ring">
                <span>Start the workshop</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/services" className="btn btn-ghost focus-ring">
                <span>Browse all services</span>
              </Link>
            </div>
          </div>
          <div className="lg:col-span-5 lg:justify-self-end">
            <dl className="grid grid-cols-2 gap-x-8 gap-y-5 border-l border-line pl-6">
              {[
                ['48h', 'Audit turnaround'],
                ['24h', 'Reply SLA'],
              ].map(([value, label]) => (
                <div key={label}>
                  <dt className="t-num font-display text-2xl font-extrabold text-ink-900">{value}</dt>
                  <dd className="mt-1 text-xs text-ink-500">{label}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </SectionShell>
    </div>
  )
}
