'use client'

import { useMemo, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { MPageHero } from '@/components/mandelo/MPageHero'
import { MReveal } from '@/components/mandelo/MReveal'
import { PageCustomSections } from '@/components/sections/PageCustomSections'
import { store } from '@/lib/data'
import {
  fetchCaseStudies,
  findPageSection,
  getCustomPageSections,
  type PageSeoData,
} from '@/lib/strapi'
import { useStrapiData } from '@/lib/useStrapiData'

const RESERVED_KEYS = ['index']

type Result = { label: string; value: string }

const IMAGES = [
  '/images/services/ai-seo.jpg',
  '/images/services/web-dev.jpg',
  '/images/services/seo.jpg',
  '/images/services/cro.jpg',
  '/images/services/ads.jpg',
  '/images/services/social.jpg',
]

const ACCENTS = ['#feda15', '#ffb800', '#263b5e', '#171a21', '#f3f4f6', '#ffffff']

const INITIAL_CASES = store.caseStudies.filter((cs) => cs.published)

function readResults(resultsJson: string): Result[] {
  try {
    const parsed = JSON.parse(resultsJson)
    return Array.isArray(parsed) ? (parsed as Result[]) : []
  } catch {
    return []
  }
}

const pad = (n: number) => String(n).padStart(2, '0')

export function MCaseStudiesPage({
  h1Override,
  pageContent,
}: {
  h1Override?: string
  pageContent?: PageSeoData
}) {
  const caseStudies = useStrapiData(fetchCaseStudies, INITIAL_CASES)
  const [filter, setFilter] = useState('All')
  const hero = pageContent?.hero
  const indexSection = findPageSection(pageContent?.sections, 'index', 'sections.rich-text')
  const extraSections = getCustomPageSections(pageContent?.sections, RESERVED_KEYS)

  const disciplines = useMemo(
    () => Array.from(new Set(caseStudies.map((cs) => cs.category))),
    [caseStudies]
  )

  const shown = useMemo(
    () => (filter === 'All' ? caseStudies : caseStudies.filter((cs) => cs.category === filter)),
    [caseStudies, filter]
  )

  const metrics = caseStudies.reduce(
    (sum, cs) => sum + Math.min(readResults(cs.resultsJson).length, 4),
    0
  )

  return (
    <>
      <MPageHero
        eyebrow={hero?.eyebrow || 'Selected work'}
        title={
          h1Override || hero?.headline || (
            <>
              Proof, <span className="mk-serif">not promises.</span>
            </>
          )
        }
        lede={
          hero?.subheadline ||
          'Every engagement below reports the same numbers we are held to in the weekly review — search, conversion, pipeline and revenue deltas attached.'
        }
        aside={
          <div className="flex flex-wrap gap-8 border-t border-line-strong pt-5 lg:border-none lg:pt-0">
            <div>
              <span className="mk-display block text-[clamp(2rem,3vw,3rem)] leading-none">
                {pad(caseStudies.length)}
              </span>
              <span className="t-label mt-2 block">Engagements</span>
            </div>
            <div>
              <span className="mk-display block text-[clamp(2rem,3vw,3rem)] leading-none">
                {pad(disciplines.length)}
              </span>
              <span className="t-label mt-2 block">Disciplines</span>
            </div>
            <div>
              <span className="mk-display block text-[clamp(2rem,3vw,3rem)] leading-none">
                {pad(metrics)}
              </span>
              <span className="t-label mt-2 block">Metrics reported</span>
            </div>
          </div>
        }
      />

      <section className="mk-section">
        <div className="mk-container">
          <MReveal className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <span className="mk-eyebrow">{indexSection?.eyebrow || 'The index'}</span>
              {indexSection?.heading ? (
                <h2 className="mk-display mt-5 text-[clamp(2.1rem,4.2vw,3.9rem)]">
                  {indexSection.heading}
                </h2>
              ) : (
                <h2 className="mk-display mt-5 text-[clamp(2.1rem,4.2vw,3.9rem)]">
                  Engagements <span className="mk-serif">on file.</span>
                </h2>
              )}
            </div>

            <div className="mk-filter-bar mb-0 mt-0" role="group" aria-label="Filter work by discipline">
              {['All', ...disciplines].map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setFilter(item)}
                  className={filter === item ? 'is-active' : ''}
                  aria-pressed={filter === item}
                >
                  {item}
                </button>
              ))}
            </div>
          </MReveal>

          <div className="mk-work-index-grid">
            {shown.map((cs, index) => {
              const results = readResults(cs.resultsJson).slice(0, 2)
              const accent = ACCENTS[index % ACCENTS.length]
              const image = cs.coverImage || IMAGES[index % IMAGES.length]

              return (
                <MReveal key={cs.slug} delay={index * 60}>
                  <Link
                    href={`/case-studies/${cs.slug}`}
                    className="mk-index-card"
                    data-mk-cursor="view"
                    aria-label={`Read case study: ${cs.title}`}
                  >
                    <div className="mk-index-media">
                      <Image
                        src={image}
                        alt=""
                        width={1200}
                        height={860}
                        sizes="(min-width: 1024px) 48vw, 94vw"
                      />
                      <span className="mk-index-tag">{cs.category}</span>
                      <span className="mk-index-year">{cs.year}</span>
                      <span className="mk-index-dot" style={{ background: accent }} aria-hidden />
                    </div>

                    <div className="mk-index-body">
                      <div className="mk-index-client">
                        <span className="mk-display">{cs.clientName}</span>
                        <span className="mk-index-number">{pad(index + 1)}</span>
                      </div>
                      <h3>{cs.title}</h3>
                      <p>{cs.summary}</p>

                      <div className="mk-index-metrics">
                        {results.map((result) => (
                          <div key={result.label}>
                            <strong>{result.value}</strong>
                            <span>{result.label}</span>
                          </div>
                        ))}
                      </div>

                      <span className="mk-index-cta">
                        Read the case study
                        <ArrowUpRight className="h-4 w-4" aria-hidden />
                      </span>
                    </div>
                  </Link>
                </MReveal>
              )
            })}
          </div>

          {shown.length === 0 && (
            <p className="py-16 text-sm text-ink-500">No engagements match that discipline.</p>
          )}
        </div>
      </section>

      <PageCustomSections blocks={extraSections} />

      <section className="mk-section is-tint">
        <div className="mk-container">
          <MReveal className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <span className="mk-eyebrow">Start here</span>
              <h2 className="mk-display mt-5 text-[clamp(2.2rem,4.8vw,4.4rem)]">
                Have a number you need to <span className="mk-serif">move?</span>
              </h2>
              <p className="t-body mt-6 max-w-xl">
                Bring the metric. We will map the search, design, engineering and media playbook
                that gets it there — and tell you what it will take.
              </p>
            </div>
            <div className="flex flex-wrap gap-5 lg:col-span-4 lg:justify-end">
              <Link href="/contact" className="btn btn-ink">
                Start a project
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
              <Link href="/services" className="mk-text-link self-center">
                Explore services
              </Link>
            </div>
          </MReveal>
        </div>
      </section>
    </>
  )
}
