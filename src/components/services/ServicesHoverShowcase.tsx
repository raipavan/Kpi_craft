'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Pause, Play } from 'lucide-react'
import { fetchHoverServices } from '@/lib/strapi'
import { useStrapiData } from '@/lib/useStrapiData'
import { SectionShell, Rule, ArrowLink, Tag } from '@/components/ui/SectionShell'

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

/**
 * App Router discipline pages (the same five practice areas the navbar
 * mega-menu links to). Strapi categories that fall outside the map resolve
 * to the services index rather than a non-existent route.
 */
const CATEGORY_ROUTES: Record<string, string> = {
  SEO: '/services/seo',
  'Digital Marketing': '/services/digital-marketing',
  'Brand Performance': '/services/brand-performance',
  'Social Media Marketing': '/services/social-media-marketing',
  Consulting: '/services/consulting',
}

const serviceHref = (service: CoreServiceItem) => CATEGORY_ROUTES[service.category] || '/services'

export function ServicesHoverShowcase() {
  const servicesList = useStrapiData(fetchHoverServices, CORE_SERVICES)
  const [activeId, setActiveId] = useState<string>('cro')
  const [isPaused, setIsPaused] = useState(false)
  const [manuallyPaused, setManuallyPaused] = useState(false)
  const [reduceMotion, setReduceMotion] = useState(false)
  const [isDesktop, setIsDesktop] = useState(false)

  // Respect the OS motion preference: keep the panel static when reduced.
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setReduceMotion(mq.matches)
    sync()
    mq.addEventListener?.('change', sync)
    return () => mq.removeEventListener?.('change', sync)
  }, [])

  // The pause control only ships in the pinned panel, so rotate only where it exists.
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return
    const mq = window.matchMedia('(min-width: 1024px)')
    const sync = () => setIsDesktop(mq.matches)
    sync()
    mq.addEventListener?.('change', sync)
    return () => mq.removeEventListener?.('change', sync)
  }, [])

  // Ensure activeId stays valid when live Strapi documentIds arrive
  useEffect(() => {
    if (servicesList.length > 0 && !servicesList.some((s) => s.id === activeId)) {
      const croMatch = servicesList.find((s) => s.slug.includes('conversion') || s.num === '03')
      setActiveId((croMatch || servicesList[0]).id)
    }
  }, [servicesList, activeId])

  // Auto-move rotation through disciplines every 3.2s when not hovered
  useEffect(() => {
    if (isPaused || manuallyPaused || reduceMotion || !isDesktop || servicesList.length === 0) return
    const timer = setInterval(() => {
      setActiveId((prev) => {
        const idx = servicesList.findIndex((s) => s.id === prev)
        return servicesList[(idx + 1) % servicesList.length].id
      })
    }, 3200)
    return () => clearInterval(timer)
  }, [isPaused, manuallyPaused, reduceMotion, isDesktop, servicesList])

  const activeService = servicesList.find((s) => s.id === activeId) || servicesList[0]

  return (
    <SectionShell
      id="capabilities"
      index="03"
      label="Capabilities"
      tone="paper"
      title={
        <>
          Everything you need to grow, <span className="t-editorial">under one roof</span>
        </>
      }
      lede="Six disciplines, one accountable team. Hover a discipline to preview its live deliverable and verified client outcome — or tab through the list, every row is a real link and reveals the same panel."
      aside={
        <ArrowLink href="/services">
          All six disciplines
        </ArrowLink>
      }
    >
      <div
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onFocusCapture={() => setIsPaused(true)}
        onBlurCapture={() => setIsPaused(false)}
        className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14"
      >
        {/* LEFT — discipline directory. Hairline rows, never shadowed cards. */}
        <ul className="border-t border-line lg:col-span-7">
          {servicesList.map((service) => {
            const isActive = activeId === service.id

            return (
              <li key={service.id} className="border-b border-line">
                <Link
                  href={serviceHref(service)}
                  onMouseEnter={() => setActiveId(service.id)}
                  onFocus={() => setActiveId(service.id)}
                  onClick={() => setActiveId(service.id)}
                  aria-current={isActive ? 'true' : undefined}
                  className={`focus-ring group relative block py-6 pl-5 pr-1 transition-colors duration-300 ease-editorial sm:pl-7 ${
                    isActive ? 'bg-paper-2' : 'hover:bg-paper-2'
                  }`}
                >
                  {/* Signal mark: a 2px rule that draws down the active row. */}
                  <span
                    aria-hidden
                    className={`absolute left-0 top-0 h-full w-[2px] origin-top bg-signal transition-transform duration-300 ease-editorial ${
                      isActive
                        ? 'scale-y-100'
                        : 'scale-y-0 group-hover:scale-y-100 group-focus-visible:scale-y-100'
                    }`}
                  />

                  <span className="flex items-start justify-between gap-4">
                    <span className="flex min-w-0 flex-1 items-start gap-4 sm:gap-5">
                      <span
                        className={`t-index t-num shrink-0 pt-0.5 text-[1.125rem] transition-colors duration-300 ease-editorial ${
                          isActive ? 'text-ink-900' : 'text-ink-400'
                        }`}
                      >
                        {service.num}
                      </span>

                      <span className="min-w-0 flex-1">
                        <span className="font-display text-base font-bold leading-snug text-ink-900 sm:text-xl">
                          {service.title}
                        </span>

                        {/* Title + description are always readable at rest. */}
                        <span className="mt-2 block max-w-xl text-sm leading-relaxed text-ink-500">
                          {service.shortDesc}
                        </span>

                        {/* Metric stays reachable on narrow screens. */}
                        <span className="mt-3 flex items-baseline gap-2 sm:hidden">
                          <span className="t-num font-display text-base font-extrabold text-ink-900">
                            {service.metric}
                          </span>
                          <span className="t-label">{service.metricLabel}</span>
                        </span>

                        {isActive && (
                          <span className="mt-4 flex flex-wrap gap-2">
                            {service.tags.map((tag, i) => (
                              <Tag key={`${service.id}-${i}`}>{tag}</Tag>
                            ))}
                          </span>
                        )}

                        {/* Mobile preview — the same reveal, inline. */}
                        {isActive && (
                          <span className="relative mt-5 block aspect-[16/10] w-full overflow-hidden border border-line bg-paper-2 lg:hidden">
                            <Image
                              src={service.image}
                              alt={`${service.title} — ${service.metricLabel}`}
                              fill
                              sizes="(max-width: 1023px) 92vw, 520px"
                              className="object-cover object-center"
                            />
                          </span>
                        )}
                      </span>
                    </span>

                    <span className="hidden shrink-0 flex-col items-end gap-2 sm:flex">
                      <span className="t-num font-display text-lg font-extrabold leading-none text-ink-900">
                        {service.metric}
                      </span>
                      <ArrowUpRight className="h-4 w-4 text-ink-400 transition-transform duration-300 ease-editorial group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-focus-visible:-translate-y-0.5 group-focus-visible:translate-x-0.5" />
                    </span>
                  </span>
                </Link>
              </li>
            )
          })}
        </ul>

        {/* RIGHT — pinned evidence panel (cross-fade, opacity only). */}
        {activeService && (
          <aside className="hidden lg:col-span-5 lg:block">
            <div className="sticky top-28">
              <div className="mb-4 flex items-center justify-between gap-3">
                <p className="t-label flex items-center gap-2.5">
                  <span aria-hidden className="h-1.5 w-1.5 shrink-0 bg-signal" />
                  Live deliverable
                </p>
                <button
                  type="button"
                  onClick={() => setManuallyPaused((prev) => !prev)}
                  disabled={reduceMotion}
                  aria-label={
                    manuallyPaused
                      ? 'Resume automatic rotation of disciplines'
                      : 'Pause automatic rotation of disciplines'
                  }
                  className="focus-ring inline-flex h-9 items-center gap-1.5 border border-line-strong px-2.5 text-[0.625rem] font-bold uppercase tracking-[0.14em] text-ink-500 transition-colors duration-300 ease-editorial hover:border-ink-900 hover:text-ink-900 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {manuallyPaused ? (
                    <Play className="h-3 w-3" aria-hidden />
                  ) : (
                    <Pause className="h-3 w-3" aria-hidden />
                  )}
                  <span>{manuallyPaused ? 'Play' : 'Pause'}</span>
                </button>
              </div>

              <div className="relative aspect-[4/3] w-full overflow-hidden border border-line bg-paper-2">
                {servicesList.map((service) => {
                  const isSelected = activeId === service.id

                  return (
                    <div
                      key={service.id}
                      aria-hidden={!isSelected}
                      className={`absolute inset-0 transition-opacity duration-500 ease-editorial ${
                        isSelected ? 'opacity-100' : 'opacity-0'
                      }`}
                    >
                      <Image
                        src={service.image}
                        alt={isSelected ? `${service.title} — ${service.metricLabel}` : ''}
                        fill
                        priority={service.id === 'cro'}
                        sizes="(max-width: 1279px) 42vw, 520px"
                        className="object-cover object-center"
                      />
                    </div>
                  )
                })}

                {/* Dossier stamp instead of a glass caption. */}
                <span className="absolute bottom-0 left-0 inline-flex items-baseline gap-2.5 border-r border-t border-line bg-paper px-3 py-2">
                  <span className="t-index t-num text-base">{activeService.num}</span>
                  <span className="t-label">{activeService.category}</span>
                </span>
              </div>

              <div className="border-x border-b border-line bg-paper px-5 py-6">
                <p className="t-label truncate">{activeService.title}</p>

                <p className="mt-4 border-l-2 border-signal pl-4">
                  <span className="t-num block font-display text-3xl font-extrabold leading-none text-ink-900">
                    {activeService.metric}
                  </span>
                  <span className="mt-2 block text-sm text-ink-500">
                    {activeService.metricLabel}
                  </span>
                </p>

                <Rule className="my-5" />

                <div className="flex items-center justify-between gap-4">
                  <ArrowLink href={serviceHref(activeService)}>
                    Open discipline
                  </ArrowLink>
                  <Link
                    href="/contact"
                    className="focus-ring group inline-flex items-center gap-1.5 border-b-2 border-transparent pb-1 font-display text-[0.6875rem] font-bold uppercase tracking-[0.14em] text-ink-500 transition-colors duration-300 ease-editorial hover:border-signal-deep hover:text-ink-900"
                  >
                    <span>Inquire</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 ease-editorial group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </div>
            </div>
          </aside>
        )}
      </div>
    </SectionShell>
  )
}
