'use client'

import { useCallback } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react'
import { MReveal } from '@/components/mandelo/MReveal'
import { serviceHref, type PracticeGroup } from '@/lib/services'
import { fetchCaseStudies, fetchServiceBySlug } from '@/lib/strapi'
import { useStrapiData } from '@/lib/useStrapiData'
import { store, type CaseStudyData, type ServiceData } from '@/lib/data'

const parseFeatures = (featuresJson: string): string[] => {
  try {
    const parsed = JSON.parse(featuresJson)
    return Array.isArray(parsed) ? parsed.filter((f) => typeof f === 'string') : []
  } catch {
    return []
  }
}

/** Field imagery mapped to each practice, so no service page ships text-only. */
const IMAGE_BANK: Record<string, string[]> = {
  SEO: ['/images/hd/seo.jpg', '/images/hd/analytics.jpg', '/images/hd/code.jpg'],
  'Digital Marketing': ['/images/hd/strategy.jpg', '/images/hd/team.jpg', '/images/hd/analytics.jpg'],
  'Brand Performance': ['/images/hd/ads.jpg', '/images/hd/design.jpg', '/images/hd/analytics.jpg'],
  'Social Media Marketing': ['/images/hd/social.jpg', '/images/hd/design.jpg', '/images/hd/team.jpg'],
  Consulting: ['/images/hd/strategy.jpg', '/images/hd/team.jpg', '/images/hd/design.jpg'],
}

const FALLBACK_IMAGES = ['/images/hd/design.jpg', '/images/hd/strategy.jpg', '/images/hd/analytics.jpg']

/** Case-study categories are editorial, not practice names — map them separately. */
const CASE_IMAGES: Record<string, string> = {
  'SEO & Content': '/images/hd/seo.jpg',
  'UI/UX Design': '/images/hd/design.jpg',
  Branding: '/images/hd/design.jpg',
  'Digital Marketing': '/images/hd/strategy.jpg',
}

function imageSet(service: ServiceData): [string, string, string] {
  const bank = IMAGE_BANK[service.category] ?? FALLBACK_IMAGES
  const shift = Math.max(service.order - 1, 0) % bank.length
  return [
    bank[shift % bank.length],
    bank[(shift + 1) % bank.length],
    bank[(shift + 2) % bank.length],
  ]
}

const PROCESS = [
  {
    num: '01',
    title: 'Audit',
    body: 'A 48-hour teardown of the live asset, the data layer and the competitive set — with the fix list ranked by revenue impact.',
  },
  {
    num: '02',
    title: 'Build',
    body: 'Weekly sprints ship the architecture, creative and measurement in public. You see the work, not a slide about it.',
  },
  {
    num: '03',
    title: 'Compound',
    body: 'Budget follows the signal. Every month the winning channel gets more, the dead weight gets cut, the dashboard stays honest.',
  },
]

export function ServiceDetailPage({
  service,
  group,
  siblings,
  caseStudies,
}: {
  service: ServiceData
  group: PracticeGroup
  siblings: ServiceData[]
  caseStudies?: CaseStudyData[]
}) {
  const loadLive = useCallback(() => fetchServiceBySlug(service.slug), [service.slug])
  const live = useStrapiData<ServiceData | null>(loadLive, service) ?? service
  const initialStudies = caseStudies ?? store.caseStudies.filter((cs) => cs.published)
  const liveStudies = useStrapiData<CaseStudyData[]>(fetchCaseStudies, initialStudies)

  const features = parseFeatures(live.featuresJson)
  const outcomes = live.outcomes ?? []
  const body = live.detail || live.content
  const [bankHero, bankFeature, bankOutcome] = imageSet(live)
  const heroImage = live.uploadedCoverImage || bankHero
  const featureImage = live.galleryImages?.[0] || bankFeature
  const outcomeImage = live.galleryImages?.[1] || bankOutcome

  const published = liveStudies.filter((cs) => cs.published)
  const proof = published.length
    ? [published[(live.order + 1) % published.length], published[(live.order + 3) % published.length]]
    : []

  return (
    <div className="mk-svc-detail">
      {/* ==================================================================
          MASTHEAD — copy left, full-bleed field image right
         ================================================================== */}
      <section className="mk-svc-hero">
        <div className="mk-container">
          <nav aria-label="Breadcrumb" className="mk-svc-breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden>/</span>
            <Link href="/services">Services</Link>
            <span aria-hidden>/</span>
            <Link href={group.href}>{group.category}</Link>
            <span aria-hidden>/</span>
            <span aria-current="page">{live.title}</span>
          </nav>

          <div className="mk-svc-hero-grid">
            <div className="mk-svc-hero-copy">
              <MReveal>
                <span className="mk-eyebrow">
                  {group.num} — {group.category}
                </span>
                <h1 className="mk-display mt-5">{live.h1Heading || live.title}</h1>
                <p className="mk-svc-lede">{live.shortDesc}</p>

                <div className="mk-svc-actions">
                  <Link href="/contact" className="btn btn-ink">
                    Book a 4D growth audit
                    <ArrowRight className="h-4 w-4" aria-hidden />
                  </Link>
                  <Link href="/pricing" className="mk-text-link self-center">
                    Compare retainers
                  </Link>
                </div>
              </MReveal>

              <MReveal delay={140} className="mk-svc-facts">
                <div>
                  <strong>{live.metricsBadge}</strong>
                  <span>Verified benchmark</span>
                </div>
                <div>
                  <strong>{String(features.length).padStart(2, '0')}</strong>
                  <span>Deliverables in scope</span>
                </div>
                <div>
                  <strong>90</strong>
                  <span>Days to first proof point</span>
                </div>
              </MReveal>
            </div>

            <MReveal delay={100} className="mk-svc-hero-media">
              <Image
                src={heroImage}
                alt={`${live.title} — KPI Kraft field image`}
                fill
                priority
                sizes="(min-width: 1024px) 46vw, 94vw"
              />
              <div className="mk-svc-hero-top">
                <span>Practice {group.num}</span>
                <span>{live.category}</span>
              </div>
              <div className="mk-svc-statglass">
                <span className="mk-svc-statglass-label">Verified benchmark</span>
                <strong>{live.metricsBadge}</strong>
                <span className="mk-svc-statglass-sub">{live.title}</span>
              </div>
            </MReveal>
          </div>
        </div>
      </section>

      {/* ==================================================================
          THE MANDATE — editorial body with sticky rail
         ================================================================== */}
      <section className="mk-section is-tint">
        <div className="mk-container mk-svc-mandate">
          <MReveal className="mk-svc-mandate-rail">
            <span className="mk-eyebrow">01 — The mandate</span>
            <h2 className="mk-display mt-5">
              What this <span className="mk-serif">actually fixes.</span>
            </h2>
            <p>
              No awareness theatre. One constraint gets removed, one number gets moved, and the work
              is signed off against that number.
            </p>
            <Link href="/contact" className="mk-text-link mt-7">
              Scope this sprint
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
            </Link>
          </MReveal>

          <MReveal delay={90} className="mk-svc-mandate-body">
            {body.split('\n\n').map((para, idx) => (
              <p key={`${live.slug}-p-${idx}`} className={idx > 0 ? 'mt-6' : ''}>
                {para}
              </p>
            ))}

            <div className="mk-svc-snapshot">
              <div>
                <span>Engagement shape</span>
                <strong>Rolling monthly</strong>
              </div>
              <div>
                <span>Squad</span>
                <strong>Senior integrated pod</strong>
              </div>
              <div>
                <span>Reporting</span>
                <strong>Weekly, live dashboard</strong>
              </div>
            </div>
          </MReveal>
        </div>
      </section>

      {/* ==================================================================
          WHAT WE SHIP — image + deliverables
         ================================================================== */}
      <section className="mk-section">
        <div className="mk-container">
          <div className="mk-svc-row">
            <MReveal className="mk-svc-row-media">
              <Image
                src={featureImage}
                alt={`${live.title} deliverables`}
                fill
                sizes="(min-width: 1024px) 46vw, 94vw"
              />
              <span className="mk-svc-media-tag">02 — Deliverables</span>
            </MReveal>

            <MReveal delay={90} className="mk-svc-row-copy">
              <span className="mk-eyebrow">What we ship</span>
              <h2 className="mk-display mt-5">
                The work that <span className="mk-serif">moves the number.</span>
              </h2>
              <p>
                Every deliverable has an owner, a due date and a place in the reporting. Nothing is
                produced for the deck.
              </p>

              {features.length > 0 ? (
                <ul className="mk-svc-features">
                  {features.map((feature, index) => (
                    <li key={`${live.slug}-f-${index}`}>
                      <span className="mk-svc-feature-num">{String(index + 1).padStart(2, '0')}</span>
                      <span>{feature}</span>
                      <Check className="h-4 w-4 flex-none" aria-hidden />
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-6 text-sm text-ink-500">
                  A bespoke scope, written after the audit — never a template.
                </p>
              )}
            </MReveal>
          </div>
        </div>
      </section>

      {/* ==================================================================
          WHAT CHANGES — outcomes + image (reversed)
         ================================================================== */}
      <section className="mk-section is-tint">
        <div className="mk-container">
          <div className="mk-svc-row is-reverse">
            <MReveal className="mk-svc-row-media">
              <Image
                src={outcomeImage}
                alt={`${live.title} outcomes`}
                fill
                sizes="(min-width: 1024px) 46vw, 94vw"
              />
              <span className="mk-svc-media-tag">03 — Outcomes</span>
            </MReveal>

            <MReveal delay={90} className="mk-svc-row-copy">
              <span className="mk-eyebrow">What changes</span>
              <h2 className="mk-display mt-5">
                Outputs the retainer is <span className="mk-serif">measured against.</span>
              </h2>
              <p>
                At the 90-day review these are the shifts we open the dashboard to. If they are not
                moving, the plan changes — not the story.
              </p>

              <ol className="mk-svc-outcomes">
                {(outcomes.length
                  ? outcomes
                  : [
                      'A single source of truth for the metric this engagement owns.',
                      'A weekly execution rhythm the internal team can hold after we leave.',
                      'A compounding asset base instead of one-off campaign spikes.',
                    ]
                ).map((outcome, index) => (
                  <li key={`${live.slug}-o-${index}`}>
                    <span>{String(index + 1).padStart(2, '0')}</span>
                    <p>{outcome}</p>
                  </li>
                ))}
              </ol>
            </MReveal>
          </div>
        </div>
      </section>

      {/* ==================================================================
          PROCESS — three moves
         ================================================================== */}
      <section className="mk-section">
        <div className="mk-container">
          <MReveal className="mk-svc-process-head">
            <span className="mk-eyebrow">How it runs</span>
            <h2 className="mk-display mt-5">
              Audit, build, <span className="mk-serif">compound.</span>
            </h2>
            <p>
              The same cadence across every practice: a fast diagnosis, visible weekly output, and
              budget that follows the signal.
            </p>
          </MReveal>

          <div className="mk-svc-process">
            {PROCESS.map((step, index) => (
              <MReveal key={step.num} delay={index * 90} className="mk-svc-step">
                <span className="mk-svc-step-num">{step.num}</span>
                <h3 className="mk-display">{step.title}</h3>
                <p>{step.body}</p>
              </MReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ==================================================================
          PROOF — related case work
         ================================================================== */}
      {proof.length > 0 && (
        <section className="mk-section is-tint">
          <div className="mk-container">
            <MReveal className="mk-svc-proof-head">
              <div>
                <span className="mk-eyebrow">Proof, not promises</span>
                <h2 className="mk-display mt-5">
                  Work that backs <span className="mk-serif">the pitch.</span>
                </h2>
              </div>
              <Link href="/case-studies" className="mk-text-link self-end">
                All case studies
                <ArrowRight className="h-3.5 w-3.5" aria-hidden />
              </Link>
            </MReveal>

            <div className="mk-svc-proof">
              {proof.map((study, index) => (
                <MReveal key={study.slug} delay={index * 80}>
                  <Link
                    href={`/case-studies/${study.slug}`}
                    className="mk-svc-proof-card"
                    data-mk-cursor="view"
                  >
                    <div className="mk-svc-proof-media">
                      <Image
                        src={
                          study.coverImage ||
                          (index === 0
                            ? featureImage
                            : CASE_IMAGES[study.category] ?? IMAGE_BANK[study.category]?.[0] ?? heroImage)
                        }
                        alt=""
                        fill
                        sizes="(min-width: 1024px) 46vw, 94vw"
                      />
                    </div>
                    <div className="mk-svc-proof-body">
                      <span>
                        {study.category} · {study.year}
                      </span>
                      <h3>{study.clientName}</h3>
                      <p>{study.title}</p>
                      <span className="mk-svc-proof-cta">
                        Read the case study
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                      </span>
                    </div>
                  </Link>
                </MReveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ==================================================================
          ADJACENT CAPABILITIES
         ================================================================== */}
      {siblings.length > 0 && (
        <section className="mk-section">
          <div className="mk-container mk-svc-siblings-layout">
            <MReveal className="mk-svc-siblings-head">
              <span className="mk-eyebrow">More in {group.category}</span>
              <h2 className="mk-display mt-5">
                Adjacent briefs, <span className="mk-serif">same pod.</span>
              </h2>
              <p>
                Growth problems rarely sit inside one discipline. These are the other briefs we run
                under this practice.
              </p>
              <Link href={group.href} className="mk-text-link mt-7">
                {group.category} overview
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
              </Link>
            </MReveal>

            <div className="mk-svc-siblings">
              {siblings.map((sibling, index) => {
                const thumb =
                  sibling.uploadedCoverImage ||
                  (IMAGE_BANK[sibling.category] ?? FALLBACK_IMAGES)[
                    index % (IMAGE_BANK[sibling.category] ?? FALLBACK_IMAGES).length
                  ]
                return (
                  <MReveal key={sibling.slug} delay={index * 60}>
                    <Link href={serviceHref(sibling)} className="mk-svc-sibling">
                      <span className="mk-svc-sibling-media">
                        <Image src={thumb} alt="" fill sizes="120px" />
                      </span>
                      <span className="mk-svc-sibling-copy">
                        <span className="mk-svc-sibling-index">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        <span className="mk-svc-sibling-title">{sibling.title}</span>
                        <span className="mk-svc-sibling-desc">{sibling.shortDesc}</span>
                      </span>
                      <span className="mk-svc-sibling-badge">{sibling.metricsBadge}</span>
                      <ArrowUpRight className="mk-svc-sibling-arrow h-4 w-4" aria-hidden />
                    </Link>
                  </MReveal>
                )
              })}
            </div>
          </div>
        </section>
      )}

      {/* ==================================================================
          NEXT STEP — image-led CTA
         ================================================================== */}
      <section className="mk-svc-final">
        <div className="mk-container">
          <MReveal className="mk-svc-cta">
            <Image
              src={heroImage}
              alt=""
              fill
              sizes="(min-width: 1024px) 90vw, 100vw"
              className="mk-svc-cta-img"
            />
            <div className="mk-svc-cta-inner">
              <span className="mk-eyebrow">Next step</span>
              <h2 className="mk-display mt-5">
                Put {live.title.toLowerCase()} on a <span className="mk-serif">45-minute diagnostic.</span>
              </h2>
              <p>
                We audit what you have, price what is missing and hand you the fix list — yours to
                keep whether or not you hire us.
              </p>
              <div className="mk-svc-cta-actions">
                <Link href="/contact" className="btn btn-ink">
                  Start the workshop
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
                <Link href="/services" className="mk-text-link">
                  All services
                </Link>
              </div>
            </div>
          </MReveal>
        </div>
      </section>
    </div>
  )
}
