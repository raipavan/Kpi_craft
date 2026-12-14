'use client'

import { useMemo, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Search } from 'lucide-react'
import type { FaqItemData, ServiceData } from '@/lib/data'
import type { PracticeGroup } from '@/lib/services'
import { serviceHref } from '@/lib/services'
import { MPageHero } from '@/components/mandelo/MPageHero'
import { MFaq } from '@/components/mandelo/MFaq'
import { MReveal } from '@/components/mandelo/MReveal'
import { PageCustomSections } from '@/components/sections/PageCustomSections'
import {
  findPageSection,
  getCustomPageSections,
  type PageSeoData,
} from '@/lib/strapi'

const RESERVED_KEYS = ['practices', 'capabilities']

const FALLBACK_IMAGES = [
  '/images/services/seo.jpg',
  '/images/services/ads.jpg',
  '/images/services/social.jpg',
  '/images/services/web-dev.jpg',
  '/images/services/cro.jpg',
  '/images/services/ai-seo.jpg',
]

export function MServicesPage({
  services,
  groups,
  faqs,
  h1Override,
  pageContent,
}: {
  services: ServiceData[]
  groups: PracticeGroup[]
  faqs: FaqItemData[]
  h1Override?: string
  pageContent?: PageSeoData
}) {
  const [category, setCategory] = useState('All')
  const [query, setQuery] = useState('')
  const hero = pageContent?.hero
  const practicesSection = findPageSection(pageContent?.sections, 'practices', 'sections.rich-text')
  const capabilitiesSection = findPageSection(pageContent?.sections, 'capabilities', 'sections.rich-text')
  const extraSections = getCustomPageSections(pageContent?.sections, RESERVED_KEYS)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return services.filter((service) => {
      const matchesCategory = category === 'All' || service.category === category
      const matchesQuery =
        !q ||
        service.title.toLowerCase().includes(q) ||
        service.shortDesc.toLowerCase().includes(q) ||
        service.category.toLowerCase().includes(q)
      return matchesCategory && matchesQuery
    })
  }, [services, category, query])

  return (
    <>
      <MPageHero
        eyebrow={hero?.eyebrow || 'What we do'}
        title={
          h1Override || hero?.headline || (
            <>
              Growth, <span className="mk-serif">engineered.</span>
            </>
          )
        }
        lede={
          hero?.subheadline ||
          'Five practices, one senior pod. We connect search, media, social, conversion and brand into a single accountable growth system — built around how your buyers actually discover and decide.'
        }
        aside={
          <div className="flex flex-wrap gap-8 border-t border-line-strong pt-5 lg:border-none lg:pt-0">
            <div>
              <span className="mk-display block text-[clamp(2rem,3vw,3rem)] leading-none">05</span>
              <span className="t-label mt-2 block">Practices</span>
            </div>
            <div>
              <span className="mk-display block text-[clamp(2rem,3vw,3rem)] leading-none">
                {services.length}+
              </span>
              <span className="t-label mt-2 block">Capabilities</span>
            </div>
            <Link href={hero?.primaryCtaUrl || '/contact'} className="btn btn-signal self-center">
              {hero?.primaryCtaLabel || 'Book a growth audit'}
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        }
      />

      <section className="mk-section is-tint">
        <div className="mk-container">
          <MReveal>
            <span className="mk-eyebrow">{practicesSection?.eyebrow || 'The practices'}</span>
            {practicesSection?.heading ? (
              <h2 className="mk-display mt-5 max-w-[16ch] text-[clamp(2.1rem,4.2vw,3.9rem)]">
                {practicesSection.heading}
              </h2>
            ) : (
              <h2 className="mk-display mt-5 max-w-[16ch] text-[clamp(2.1rem,4.2vw,3.9rem)]">
                Pick a lane, or let us connect <span className="mk-serif">all of them.</span>
              </h2>
            )}
          </MReveal>

          <div className="mk-practice-grid mt-12">
            {groups.map((group, index) => (
              <MReveal key={group.category} delay={index * 60}>
                <Link href={group.href} className="mk-practice-card">
                  <div>
                    <span className="num">{group.num}</span>
                    <h3>{group.category}</h3>
                    <span className="count">
                      {group.services.length} capabilit{group.services.length === 1 ? 'y' : 'ies'}
                    </span>
                  </div>
                  <span className="arrow" aria-hidden>
                    ↗
                  </span>
                </Link>
              </MReveal>
            ))}
          </div>

          <MReveal delay={100}>
            <div className="mt-16 flex flex-wrap items-end justify-between gap-8">
              <div>
                <span className="mk-eyebrow">{capabilitiesSection?.eyebrow || 'Capabilities on file'}</span>
                {capabilitiesSection?.heading ? (
                  <h2 className="mk-display mt-5 text-[clamp(2.1rem,4.2vw,3.9rem)]">
                    {capabilitiesSection.heading}
                  </h2>
                ) : (
                  <h2 className="mk-display mt-5 text-[clamp(2.1rem,4.2vw,3.9rem)]">
                    Everything we can put <span className="mk-serif">to work.</span>
                  </h2>
                )}
              </div>

              <label className="flex h-12 w-full max-w-xs items-center gap-3 rounded-full border border-line-strong bg-mandelo-white px-5">
                <Search className="h-4 w-4 text-ink-400" aria-hidden />
                <span className="sr-only">Search services</span>
                <input
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search capabilities"
                  className="w-full bg-transparent text-sm text-ink-900 outline-none placeholder:text-ink-400"
                />
              </label>
            </div>

            <div className="mk-filter-bar" role="group" aria-label="Filter services by practice">
              {['All', ...groups.map((group) => group.category)].map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setCategory(item)}
                  className={category === item ? 'is-active' : ''}
                  aria-pressed={category === item}
                >
                  {item}
                </button>
              ))}
            </div>

            <div className="mk-service-grid">
              {filtered.map((service, index) => (
                <Link key={service.slug} href={serviceHref(service)} className="mk-service-card">
                  <div className="mk-service-card-media">
                    <Image
                      src={service.image || FALLBACK_IMAGES[index % FALLBACK_IMAGES.length]}
                      alt=""
                      width={720}
                      height={450}
                      sizes="(min-width: 1024px) 30vw, (min-width: 700px) 46vw, 92vw"
                    />
                    <span>{service.category}</span>
                  </div>
                  <div className="mk-service-card-body">
                    <h3>{service.title}</h3>
                    <p>{service.shortDesc}</p>
                    <div className="mk-service-card-foot">
                      <span className="badge">{service.metricsBadge}</span>
                      <span className="inline-flex items-center gap-1.5 text-ink-900">
                        Explore <ArrowRight className="h-3 w-3" aria-hidden />
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            {filtered.length === 0 && (
              <p className="py-12 text-sm text-ink-500">
                No capability matches that search. Try a broader term.
              </p>
            )}
          </MReveal>
        </div>
      </section>

      <PageCustomSections blocks={extraSections} />

      <MFaq faqs={faqs} />
    </>
  )
}
