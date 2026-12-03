'use client'

import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { ArrowLink, Rule, SectionShell, Tag } from '@/components/ui/SectionShell'
import { store } from '@/lib/data'
import { fetchCaseStudies } from '@/lib/strapi'
import { useStrapiData } from '@/lib/useStrapiData'
import { getCaseStudyHref } from '@/components/home/CaseStudyDarkShowcase'
import { ArrowUpRight } from 'lucide-react'
import Link from 'next/link'

const INITIAL_CASES = store.caseStudies.filter((cs) => cs.published)

type Result = { label: string; value: string }

function readResults(resultsJson: string): Result[] {
  try {
    const parsed = JSON.parse(resultsJson)
    return Array.isArray(parsed) ? (parsed as Result[]) : []
  } catch {
    return []
  }
}

const pad = (n: number) => String(n).padStart(2, '0')

export default function CaseStudiesPage() {
  const caseStudies = useStrapiData(fetchCaseStudies, INITIAL_CASES)

  const disciplines = Array.from(new Set(caseStudies.map((cs) => cs.category)))
  const years = Array.from(new Set(caseStudies.map((cs) => cs.year))).sort()
  const headlineMetrics = caseStudies.reduce(
    (sum, cs) => sum + Math.min(readResults(cs.resultsJson).length, 4),
    0
  )

  const stats = [
    { label: 'Engagements', value: pad(caseStudies.length) },
    { label: 'Disciplines', value: pad(disciplines.length) },
    { label: 'Metrics reported', value: pad(headlineMetrics) },
    { label: 'Volumes', value: years.length ? `${years[0]}–${years[years.length - 1]}` : '—' },
  ]

  const leadStudy = caseStudies[0]

  return (
    <div className="flex min-h-screen flex-col surface-paper text-ink-700">
      <Navbar />

      <main id="main" className="flex-1">
        {/* ── Masthead ─────────────────────────────────────────────────────── */}
        <header className="surface-paper">
          <div className="mx-auto w-full max-w-measure px-5 pb-16 pt-8 sm:px-8 lg:pb-20">
            <Rule className="mb-10" />

            <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
              <div className="flex items-baseline gap-4 lg:col-span-3">
                <span className="t-index text-[2.5rem] leading-none sm:text-[3.25rem]">
                  {pad(caseStudies.length)}
                </span>
                <span className="t-label pt-1">
                  Work
                  <br />
                  Dossier
                </span>
              </div>

              <div className="lg:col-span-9">
                <p className="t-label mb-6 flex items-center gap-2.5">
                  <span aria-hidden className="h-1.5 w-1.5 bg-signal" />
                  Verified client results
                </p>

                <h1 className="t-display text-[2.25rem] sm:text-[3.25rem] lg:text-[3.75rem]">
                  Case studies &amp; growth proof, measured end to end.
                </h1>

                <p className="t-editorial mt-7 max-w-2xl text-[1.375rem] text-ink-900 sm:text-[1.625rem]">
                  Every dossier below reports the same four numbers we are held to in the weekly
                  review.
                </p>

                <p className="t-body mt-6 text-[1.0625rem]">
                  How KPI Kraft deploys technical AI SEO, high-converting bento interface redesigns
                  and algorithmic paid acquisition — with the acquisition cost, pipeline and revenue
                  deltas attached.
                </p>
              </div>
            </div>

            <dl className="mt-14 grid grid-cols-2 border-t border-line pt-6 sm:grid-cols-4">
              {stats.map((stat, idx) => (
                <div
                  key={stat.label}
                  className={`flex flex-col gap-1.5 pb-2 ${
                    idx > 0 ? 'sm:border-l sm:border-line sm:pl-6' : ''
                  }`}
                >
                  <dt className="t-label">{stat.label}</dt>
                  <dd className="t-num font-display text-base font-extrabold text-ink-900 sm:text-lg">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>

            {leadStudy && (
              <div className="mt-12 flex flex-wrap items-center gap-x-10 gap-y-5 border-t border-line pt-8">
                <p className="text-xs text-ink-500">
                  Most recent record —{' '}
                  <span className="font-bold text-ink-900">{leadStudy.clientName}</span>,{' '}
                  <span className="t-num">{leadStudy.year}</span>
                </p>
                <ArrowLink href={getCaseStudyHref(leadStudy.slug)}>Open the latest dossier</ArrowLink>
              </div>
            )}
          </div>
        </header>

        {/* ── 01 — Editorial index of engagements ──────────────────────────── */}
        <SectionShell
          index="01"
          label="The index"
          tone="tint"
          title="Engagements on file"
          lede="Newest first. Open any row for the full challenge, the engineered solution and the verified result set."
        >
          <ol className="divide-y divide-line border-y border-line">
            {caseStudies.map((cs, idx) => {
              const results = readResults(cs.resultsJson).slice(0, 4)

              return (
                <li key={cs.slug} className="group relative">
                  <Link
                    href={getCaseStudyHref(cs.slug)}
                    className="focus-ring block px-0 py-9 transition-colors hover:bg-paper sm:px-4 lg:py-11"
                    aria-label={`Read case study: ${cs.title}`}
                  >
                    <div className="grid gap-5 sm:grid-cols-12 sm:gap-6">
                      <div className="flex items-baseline gap-3 sm:col-span-1 sm:pt-1">
                        <span className="t-index text-[1.125rem] sm:text-[1.375rem]">
                          {pad(idx + 1)}
                        </span>
                        <span
                          aria-hidden
                          className="hidden h-px w-5 origin-left bg-line-strong transition-all duration-300 ease-editorial group-hover:w-9 group-hover:bg-signal-deep sm:block"
                        />
                      </div>

                      <div className="sm:col-span-7">
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                          <span className="font-display text-sm font-extrabold uppercase tracking-[0.12em] text-ink-900">
                            {cs.clientName}
                          </span>
                          <span aria-hidden className="h-1.5 w-1.5 bg-signal" />
                          <span className="t-num text-xs font-semibold text-ink-500">{cs.year}</span>
                        </div>

                        <h3 className="t-display mt-3 text-xl leading-snug transition-transform duration-300 ease-editorial group-hover:translate-x-1 sm:text-[1.625rem]">
                          {cs.title}
                        </h3>

                        <p className="t-body mt-3 text-[0.9375rem]">{cs.summary}</p>

                        <div className="mt-5">
                          <Tag>{cs.category}</Tag>
                        </div>
                      </div>

                      <div className="sm:col-span-4">
                        <dl className="grid grid-cols-2 gap-x-6 gap-y-5 border-line sm:border-l sm:pl-6">
                          {results.map((r) => (
                            <div key={r.label} className="flex min-w-0 flex-col gap-1.5">
                              <dt className="text-[0.6875rem] font-semibold uppercase tracking-[0.1em] leading-snug text-ink-500">
                                {r.label}
                              </dt>
                              <dd className="t-num break-words font-display text-xl font-extrabold leading-none text-ink-900 sm:text-[1.5rem]">
                                {r.value}
                              </dd>
                            </div>
                          ))}
                        </dl>

                        <span className="mt-6 inline-flex items-center gap-2 font-display text-[0.6875rem] font-bold uppercase tracking-[0.14em] text-ink-900">
                          Read full study
                          <ArrowUpRight
                            aria-hidden
                            className="h-3.5 w-3.5 transition-transform duration-300 ease-editorial group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                          />
                        </span>
                      </div>
                    </div>
                  </Link>
                </li>
              )
            })}
          </ol>
        </SectionShell>

        {/* ── 02 — Disciplines behind the results ──────────────────────────── */}
        <SectionShell
          index="02"
          label="Disciplines"
          tone="paper"
          title="What each dossier actually changed"
          lede="Six engagements, four practices. The same senior pod runs discovery, design, engineering and media — no hand-offs to juniors."
        >
          <ul className="divide-y divide-line border-y border-line">
            {disciplines.map((discipline, idx) => {
              const scoped = caseStudies.filter((cs) => cs.category === discipline)
              const best = readResults(scoped[0]?.resultsJson || '[]')[0]

              return (
                <li key={discipline} className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3 py-7">
                  <div className="flex min-w-0 items-baseline gap-5">
                    <span className="t-index text-[1.125rem] sm:text-[1.375rem]">{pad(idx + 1)}</span>
                    <div className="min-w-0">
                      <h3 className="font-display text-lg font-extrabold text-ink-900">{discipline}</h3>
                      <p className="mt-1.5 text-xs text-ink-500">
                        <span className="t-num">{pad(scoped.length)}</span>{' '}
                        {scoped.length === 1 ? 'engagement' : 'engagements'} on file ·{' '}
                        {scoped.map((cs) => cs.clientName).join(', ')}
                      </p>
                    </div>
                  </div>
                  {best && (
                    <p className="text-xs text-ink-500">
                      Lead metric{' '}
                      <span className="t-num font-display text-base font-extrabold text-ink-900">
                        {best.value}
                      </span>{' '}
                      <span className="uppercase tracking-[0.1em]">{best.label}</span>
                    </p>
                  )}
                </li>
              )
            })}
          </ul>

          <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-5 border-t border-line pt-10">
            <Link href="/contact" className="btn btn-signal focus-ring">
              Book a free 4D growth audit
            </Link>
            <ArrowLink href="/blog">Read the underlying research</ArrowLink>
          </div>
        </SectionShell>
      </main>

      <Footer />
    </div>
  )
}
