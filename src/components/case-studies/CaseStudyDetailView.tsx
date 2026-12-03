'use client'

import { useState, useEffect } from 'react'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { ArrowLink, Rule, SectionShell, Tag } from '@/components/ui/SectionShell'
import { getCaseStudyHref } from '@/components/home/CaseStudyDarkShowcase'
import { fetchCaseStudyBySlug } from '@/lib/strapi'
import { store, type CaseStudyData } from '@/lib/data'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import Link from 'next/link'

type Result = { label: string; value: string }

function readResults(resultsJson: string): Result[] {
  try {
    const parsed = JSON.parse(resultsJson)
    return Array.isArray(parsed) ? (parsed as Result[]) : []
  } catch {
    return []
  }
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

function toIsoDate(value: Date | string | undefined): string {
  const date = value instanceof Date ? value : new Date(String(value ?? ''))
  return Number.isNaN(date.getTime()) ? '' : date.toISOString().slice(0, 10)
}

function formatLongDate(value: Date | string | undefined): string {
  const iso = toIsoDate(value)
  if (!iso) return 'Current volume'
  const [year, month, day] = iso.split('-')
  return `${Number(day)} ${MONTHS[Number(month) - 1]} ${year}`
}

const pad = (n: number) => String(n).padStart(2, '0')

export function CaseStudyDetailView({
  slug,
  initialStudy,
}: {
  slug: string
  initialStudy?: CaseStudyData | null
}) {
  const [study, setStudy] = useState<CaseStudyData | null>(initialStudy || null)
  const [loading, setLoading] = useState(!initialStudy)

  useEffect(() => {
    if (!slug) return
    let active = true
    fetchCaseStudyBySlug(slug)
      .then((live) => {
        if (active && live) setStudy(live)
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [slug])

  if (loading && !study) {
    return (
      <div className="flex min-h-screen flex-col surface-paper text-ink-700">
        <Navbar />
        <main id="main" className="flex-1">
          <div className="mx-auto w-full max-w-measure px-5 py-24 sm:px-8">
            <Rule className="mb-8" />
            <p className="t-label">Retrieving dossier</p>
            <p className="t-editorial mt-4 text-2xl text-ink-900">Loading the client record…</p>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  if (!study) {
    return (
      <div className="flex min-h-screen flex-col surface-paper text-ink-700">
        <Navbar />
        <main id="main" className="flex-1">
          <div className="mx-auto w-full max-w-measure px-5 py-24 sm:px-8">
            <Rule className="mb-8" />
            <p className="t-label mb-4 flex items-center gap-2.5">
              <span aria-hidden className="h-1.5 w-1.5 bg-signal" />
              404 — Not in the dossier
            </p>
            <h1 className="t-display text-[2rem] sm:text-[2.75rem]">Case study not found</h1>
            <p className="t-body mt-5">
              The record <span className="t-num font-bold text-ink-900">{slug || '—'}</span> is not
              filed in this volume. It may have been renamed or unpublished.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-x-10 gap-y-5">
              <Link href="/case-studies" className="btn btn-ink focus-ring">
                <ArrowLeft aria-hidden className="h-4 w-4" />
                Back to all work
              </Link>
              <ArrowLink href="/blog">Read the journal</ArrowLink>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  const results = readResults(study.resultsJson)
  const iso = toIsoDate(study.createdAt)
  const related = store.caseStudies
    .filter((cs) => cs.published && cs.slug !== study.slug)
    .slice(0, 3)
  const dossierNumber = Math.max(
    store.caseStudies.filter((cs) => cs.published).findIndex((cs) => cs.slug === study.slug) + 1,
    1
  )

  // Sections are numbered as they render, so an empty result set never
  // leaves a gap in the dossier index.
  let sectionCursor = 0
  const nextSection = () => pad((sectionCursor += 1))

  return (
    <div className="flex min-h-screen flex-col surface-paper text-ink-700">
      <Navbar />

      <main id="main" className="flex-1">
        <article>
          {/* ── Dossier header ─────────────────────────────────────────────── */}
          <header className="surface-paper">
            <div className="mx-auto w-full max-w-measure px-5 pb-14 pt-8 sm:px-8 lg:pb-16">
              <Rule className="mb-8" />

              <nav aria-label="Breadcrumb" className="mb-10">
                <Link
                  href="/case-studies"
                  className="focus-ring group inline-flex items-center gap-2.5 font-display text-xs font-bold uppercase tracking-[0.08em] text-ink-500 transition-colors hover:text-ink-900"
                >
                  <ArrowLeft
                    aria-hidden
                    className="h-3.5 w-3.5 transition-transform duration-300 ease-editorial group-hover:-translate-x-1"
                  />
                  Back to all work
                </Link>
              </nav>

              <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
                <div className="flex items-baseline gap-4 lg:col-span-3">
                  <span className="t-index text-[2.5rem] leading-none sm:text-[3.25rem]">
                    {pad(dossierNumber)}
                  </span>
                  <span className="t-label pt-1">
                    Client
                    <br />
                    dossier
                  </span>
                </div>

                <div className="lg:col-span-9">
                  <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
                    <Tag>{study.category}</Tag>
                    <span className="font-display text-sm font-extrabold uppercase tracking-[0.12em] text-ink-900">
                      {study.clientName}
                    </span>
                    <span aria-hidden className="h-1.5 w-1.5 bg-signal" />
                    <span className="t-num text-xs font-semibold text-ink-500">{study.year}</span>
                  </div>

                  <h1 className="t-display mt-7 text-[2rem] sm:text-[2.75rem] lg:text-[3.25rem]">
                    {study.title}
                  </h1>

                  <p className="t-editorial mt-7 max-w-2xl text-[1.375rem] text-ink-900 sm:text-[1.625rem]">
                    {study.summary}
                  </p>

                  <dl className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-line pt-5 text-xs text-ink-500">
                    <div className="flex items-center gap-2">
                      <dt className="t-label">Filed</dt>
                      <dd>
                        <time dateTime={iso || undefined} className="t-num font-semibold text-ink-700">
                          {formatLongDate(study.createdAt)}
                        </time>
                      </dd>
                    </div>
                    <div className="flex items-center gap-2">
                      <dt className="t-label">Discipline</dt>
                      <dd className="font-semibold text-ink-700">{study.category}</dd>
                    </div>
                    <div className="flex items-center gap-2">
                      <dt className="t-label">Metrics logged</dt>
                      <dd className="t-num font-semibold text-ink-700">{pad(results.length)}</dd>
                    </div>
                  </dl>
                </div>
              </div>
            </div>
          </header>

          {/* ── Verified result set ────────────────────────────────────────── */}
          {results.length > 0 && (
            <SectionShell
              index={nextSection()}
              label="Verified results"
              tone="tint"
              title="The numbers we report against"
              lede="Pulled from the client's own attribution stack, not our dashboard. Reviewed in the weekly KPI session."
            >
              <dl className="grid grid-cols-2 gap-px border-y border-line bg-line lg:grid-cols-4">
                {results.map((r) => (
                  <div key={r.label} className="flex min-w-0 flex-col gap-2.5 surface-tint px-3.5 py-7 sm:px-5">
                    <dt className="text-[0.6875rem] font-semibold uppercase tracking-[0.12em] leading-snug text-ink-500">
                      {r.label}
                    </dt>
                    <dd className="t-num break-words font-display text-[1.5rem] font-extrabold leading-none text-ink-900 sm:text-[2.25rem]">
                      {r.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </SectionShell>
          )}

          {/* ── Challenge + solution, hairline split ─────────────────────────── */}
          <SectionShell
            index={nextSection()}
            label="The engagement"
            tone="paper"
            title="Bottlenecks, then the engineered response"
            lede="Where the account started, and the system we shipped to move it — in the order it was built."
            aside={
              <p className="t-label flex items-center gap-2.5">
                <span aria-hidden className="h-1.5 w-1.5 bg-signal" />
                {study.clientName} · <span className="t-num">{study.year}</span>
              </p>
            }
          >
            <div className="grid border-y border-line lg:grid-cols-2">
              <section className="border-b border-line py-8 lg:border-b-0 lg:border-r lg:pr-12 lg:py-10">
                <h3 className="font-display text-xs font-bold uppercase tracking-[0.14em] text-ink-500">
                  The challenge
                </h3>
                <p className="t-display mt-4 text-xl leading-snug sm:text-[1.5rem]">
                  Acquisition friction
                </p>
                <p className="mt-4 max-w-2xl text-[1.0625rem] leading-[1.75] text-ink-700">
                  {study.challenge}
                </p>
              </section>

              <section className="py-8 lg:pl-12 lg:py-10">
                <h3 className="font-display text-xs font-bold uppercase tracking-[0.14em] text-ink-500">
                  The solution
                </h3>
                <p className="t-display mt-4 text-xl leading-snug sm:text-[1.5rem]">
                  Engineered strategy
                </p>
                <p className="mt-4 max-w-2xl text-[1.0625rem] leading-[1.75] text-ink-700">
                  {study.solution}
                </p>
              </section>
            </div>
          </SectionShell>

          {/* ── Related dossiers ───────────────────────────────────────────────── */}
          {related.length > 0 && (
            <SectionShell
              index={nextSection()}
              label="More records"
              tone="tint"
              title="Adjacent engagements"
              lede="Other dossiers filed by the same pod across search, product design and paid media."
            >
              <ul className="divide-y divide-line border-y border-line">
                {related.map((item, idx) => (
                  <li key={item.slug} className="group">
                    <Link
                      href={getCaseStudyHref(item.slug)}
                      className="focus-ring flex items-start gap-5 py-7 transition-colors hover:bg-paper-2 sm:gap-8"
                    >
                      <span className="t-index text-[1.125rem] sm:text-[1.375rem]">{pad(idx + 1)}</span>
                      <span className="min-w-0 flex-1">
                        <span className="flex flex-wrap items-center gap-x-4 gap-y-2">
                          <span className="font-display text-xs font-extrabold uppercase tracking-[0.12em] text-ink-900">
                            {item.clientName}
                          </span>
                          <span className="t-num text-[0.6875rem] font-semibold text-ink-500">
                            {item.year}
                          </span>
                        </span>
                        <h3 className="mt-2 font-display text-lg font-extrabold leading-snug text-ink-900 transition-transform duration-300 ease-editorial group-hover:translate-x-1">
                          {item.title}
                        </h3>
                        <p className="t-body mt-2 text-sm">{item.summary}</p>
                      </span>
                      <ArrowUpRight
                        aria-hidden
                        className="mt-1 h-4 w-4 shrink-0 text-ink-500 transition-transform duration-300 ease-editorial group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink-900"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </SectionShell>
          )}

          {/* ── Next step ──────────────────────────────────────────────────── */}
          <SectionShell
            index={nextSection()}
            label="Next step"
            tone="tint"
            title="Achieve similar verified growth"
            lede="Book a free strategy audit and a senior squad maps the same playbook onto your funnel, account and stack."
          >
            <div className="flex flex-wrap items-center gap-x-8 gap-y-5 border-t border-line pt-10">
              <Link href="/contact" className="btn btn-signal focus-ring">
                Schedule a strategy call
              </Link>
              <ArrowLink href="/pricing">Compare engagement tiers</ArrowLink>
            </div>
          </SectionShell>
        </article>
      </main>

      <Footer />
    </div>
  )
}
