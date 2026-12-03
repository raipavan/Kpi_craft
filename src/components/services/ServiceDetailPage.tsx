'use client'

import { useCallback } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react'
import { ArrowLink, SectionShell, Tag } from '@/components/ui/SectionShell'
import { serviceHref, type PracticeGroup } from '@/lib/services'
import { fetchServiceBySlug } from '@/lib/strapi'
import { useStrapiData } from '@/lib/useStrapiData'
import type { ServiceData } from '@/lib/data'

const parseFeatures = (featuresJson: string): string[] => {
  try {
    const parsed = JSON.parse(featuresJson)
    return Array.isArray(parsed) ? parsed.filter((f) => typeof f === 'string') : []
  } catch {
    return []
  }
}

const stepStyle = (ms: number) =>
  ({ style: { '--d': `${ms}ms` } } as React.HTMLAttributes<HTMLElement>)

const ENGAGEMENT_FACTS: [string, string][] = [
  ['48h', 'Audit turnaround'],
  ['Weekly', 'Sprint cadence'],
  ['24h', 'Reply SLA'],
]

export function ServiceDetailPage({
  service,
  group,
  siblings,
}: {
  service: ServiceData
  group: PracticeGroup
  siblings: ServiceData[]
}) {
  const loadLive = useCallback(() => fetchServiceBySlug(service.slug), [service.slug])
  const live = useStrapiData<ServiceData | null>(loadLive, service) ?? service

  const features = parseFeatures(live.featuresJson)
  const outcomes = live.outcomes ?? []
  const body = live.detail || live.content

  // Dossier numbering stays sequential even when the optional sections drop out.
  let counter = 0
  const next = () => String(++counter).padStart(2, '0')
  const idxMandate = next()
  const idxOutcomes = outcomes.length > 0 ? next() : ''
  const idxSiblings = siblings.length > 0 ? next() : ''
  const idxNext = next()

  return (
    <div className="bg-paper text-ink-700">
      {/* ====================================================================
          MASTHEAD
         ==================================================================== */}
      <section className="surface-paper">
        <div className="mx-auto w-full max-w-measure px-5 pb-16 pt-8 sm:px-8 sm:pt-10 lg:pb-24">
          <nav aria-label="Breadcrumb" {...stepStyle(0)} className="reveal">
            <ol className="flex flex-wrap items-baseline gap-x-2 text-xs text-ink-500">
              <li>
                <Link href="/" className="focus-ring hover:text-ink-900">
                  Home
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li>
                <Link href="/services" className="focus-ring hover:text-ink-900">
                  Services
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li>
                <Link href={group.href} className="focus-ring hover:text-ink-900">
                  {group.category}
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li aria-current="page" className="font-display font-bold uppercase tracking-[0.08em] text-ink-900">
                {live.title}
              </li>
            </ol>
          </nav>

          <div className="mt-10 grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
            <div {...stepStyle(60)} className="reveal lg:col-span-8">
              <div className="flex items-baseline gap-4">
                <span className="t-index text-[2.25rem] leading-none sm:text-[2.75rem]">
                  {group.num}
                </span>
                <span className="t-label pt-1">{group.category}</span>
              </div>

              {/* 2px signal mark — plain height utility, not .rule, so the colour holds */}
              <span aria-hidden className="rule-draw mt-6 block h-[2px] w-16 origin-left bg-signal" />

              <h1 className="t-display mt-8 text-[2.25rem] leading-[1.02] sm:text-[3.25rem] lg:text-[4rem]">
                {live.title}
              </h1>

              <p className="t-body mt-6 text-base">{live.shortDesc}</p>

              <div className="mt-9 flex flex-wrap items-center gap-x-4 gap-y-3">
                <Link href="/contact" className="btn btn-ink focus-ring">
                  <span>Book a 4D growth audit</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <ArrowLink href="/pricing">Compare retainers</ArrowLink>
              </div>
            </div>

            {/* Fact plate — hairlines instead of a shadowed card */}
            <div {...stepStyle(160)} className="reveal lg:col-span-4">
              <div className="border border-line-strong">
                <div className="flex items-center justify-between gap-4 border-b border-line px-5 py-4">
                  <span className="t-label">Service brief</span>
                  <span className="t-num font-display text-xs font-bold text-ink-500">
                    {String(live.order).padStart(2, '0')}
                  </span>
                </div>

                <dl className="divide-y divide-line">
                  <div className="flex items-baseline justify-between gap-4 px-5 py-4">
                    <dt className="text-sm text-ink-500">Headline benchmark</dt>
                    <dd className="t-num font-display text-2xl font-extrabold text-ink-900">
                      {live.metricsBadge}
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-4 px-5 py-4">
                    <dt className="text-sm text-ink-500">Deliverables in scope</dt>
                    <dd className="t-num font-display text-2xl font-extrabold text-ink-900">
                      {String(features.length).padStart(2, '0')}
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-4 px-5 py-4">
                    <dt className="text-sm text-ink-500">Content source</dt>
                    <dd>
                      <Tag>Strapi fed</Tag>
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>

          {live.image && (
            <div {...stepStyle(240)} className="reveal relative mt-14 aspect-[21/9] w-full overflow-hidden border border-line-strong bg-paper-3">
              <Image
                src={live.image}
                alt={`${live.title} — KPI Kraft engagement sample`}
                fill
                priority
                sizes="(min-width: 1024px) 1088px, 100vw"
                className="object-cover"
              />
            </div>
          )}
        </div>
      </section>

      {/* ====================================================================
          01 — THE MANDATE
         ==================================================================== */}
      <SectionShell
        index={idxMandate}
        label="The mandate"
        tone="tint"
        title="What this engagement actually fixes"
        lede="No awareness theatre. One constraint gets removed, one number gets moved, and the work is signed off against that number."
      >
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-8">
            {body.split('\n\n').map((para, idx) => (
              <p
                key={`${live.slug}-p-${idx}`}
                className={`text-lg leading-relaxed text-ink-700 ${idx > 0 ? 'mt-6' : ''}`}
              >
                {para}
              </p>
            ))}

            {features.length > 0 && (
              <>
                <h3 className="t-label mt-12">What we ship</h3>
                <ul className="mt-4 grid gap-x-10 sm:grid-cols-2">
                  {features.map((feat, idx) => (
                    <li key={`${live.slug}-${idx}`} className="flex items-start gap-3 border-b border-line py-4">
                      <span className="t-num font-display text-[0.6875rem] font-bold text-ink-400">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="flex-1 text-sm leading-relaxed text-ink-700">{feat}</span>
                      <Check aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-ink-500" />
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>

          <aside className="lg:col-span-4 lg:sticky lg:top-24">
            <div className="border border-line-strong bg-paper">
              <div className="border-b border-line px-5 py-4">
                <h3 className="t-label">How it runs</h3>
              </div>
              <dl className="divide-y divide-line">
                {ENGAGEMENT_FACTS.map(([value, label]) => (
                  <div key={label} className="flex items-baseline justify-between gap-4 px-5 py-4">
                    <dt className="text-xs text-ink-500">{label}</dt>
                    <dd className="t-num font-display text-lg font-extrabold text-ink-900">{value}</dd>
                  </div>
                ))}
              </dl>
              <div className="border-t border-line px-5 py-5">
                <Link href="/contact" className="btn btn-ghost focus-ring w-full justify-center">
                  <span>Scope this</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </SectionShell>

      {/* ====================================================================
          02 — WHAT CHANGES (skipped until the CMS carries outcomes)
         ==================================================================== */}
      {outcomes.length > 0 && (
        <SectionShell
          index={idxOutcomes}
          label="What changes"
          tone="paper"
          title="The three shifts a client signs off on"
          lede="Deliverables are the input. These are the outputs the retainer is measured against at the 90-day review."
        >
          <ol className="grid gap-px overflow-hidden border border-line bg-line md:grid-cols-3">
            {outcomes.map((outcome, idx) => (
              <li key={`${live.slug}-out-${idx}`} className="flex h-full flex-col justify-between bg-paper p-6 lg:p-8">
                <span className="t-num font-display text-sm font-bold text-ink-400">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <p className="mt-8 text-base leading-relaxed text-ink-700">{outcome}</p>
              </li>
            ))}
          </ol>
        </SectionShell>
      )}

      {/* ====================================================================
          MORE IN THIS PRACTICE
         ==================================================================== */}
      {siblings.length > 0 && (
        <SectionShell
          index={idxSiblings}
          label={`More in ${group.category}`}
          tone="tint"
          title="Adjacent capabilities, same practice"
          lede="Growth problems rarely sit inside one discipline. These are the other briefs we run under this practice."
          aside={
            <ArrowLink href={group.href}>
              {group.category} overview
            </ArrowLink>
          }
        >
          <ul className="grid gap-x-8 border-t border-line sm:grid-cols-2">
            {siblings.map((sibling, idx) => (
              <li key={sibling.slug} className="border-b border-line">
                <Link
                  href={serviceHref(sibling)}
                  className="focus-ring group flex items-baseline gap-4 py-5 transition-colors"
                >
                  <span className="t-num font-display text-[0.6875rem] font-bold text-ink-400 transition-colors group-hover:text-ink-900">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="flex-1">
                    <span className="block font-display text-sm font-bold text-ink-700 transition-colors group-hover:text-ink-900">
                      {sibling.title}
                    </span>
                    <span className="mt-1 block text-xs leading-relaxed text-ink-500">
                      {sibling.shortDesc}
                    </span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-ink-400 transition-transform duration-300 ease-editorial group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink-900" />
                </Link>
              </li>
            ))}
          </ul>
        </SectionShell>
      )}

      {/* ====================================================================
          NEXT STEP
         ==================================================================== */}
      <SectionShell
        index={idxNext}
        label="Next step"
        tone="paper"
        title={`Put ${live.title.toLowerCase()} on a 45-minute diagnostic`}
        lede="We audit what you have, price what is missing and hand you the fix list — yours to keep whether or not you hire us."
      >
        <div className="grid gap-8 border-t border-line pt-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-4">
              <Link href="/contact" className="btn btn-signal focus-ring">
                <span>Start the workshop</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/case-studies" className="btn btn-ghost focus-ring">
                <span>See related work</span>
              </Link>
              <Link href="/services" className="btn btn-ghost focus-ring">
                <span>All services</span>
              </Link>
            </div>
          </div>
          <div className="lg:col-span-5 lg:justify-self-end">
            <p className="max-w-xs text-xs leading-relaxed text-ink-500">
              Part of{' '}
              <Link
                href={group.href}
                className="focus-ring font-display font-bold uppercase tracking-[0.08em] text-ink-900 underline decoration-signal underline-offset-4"
              >
                {group.category}
              </Link>
              . Benchmarks shown are client-verified unless marked as directional.
            </p>
          </div>
        </div>
      </SectionShell>
    </div>
  )
}
