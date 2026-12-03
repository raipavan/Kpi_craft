'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { fetchCaseStudies } from '@/lib/strapi'
import { useStrapiData } from '@/lib/useStrapiData'
import { store } from '@/lib/data'
import { ArrowLink, SectionShell, Tag } from '@/components/ui/SectionShell'

const STATIC_CASE_SLUGS = new Set(store.caseStudies.map((c) => c.slug))

export function getCaseStudyHref(slug: string) {
  return STATIC_CASE_SLUGS.has(slug)
    ? `/case-studies/${slug}`
    : `/case-studies/view?slug=${encodeURIComponent(slug)}`
}

interface CaseStudyItem {
  slug: string
  title: string
  clientName: string
  category: string
  summary: string
  resultsJson: string
}

type Result = { label: string; value: string }

const CATEGORIES = ['All Work', 'Digital Marketing', 'UI/UX Design', 'SEO & Content', 'Branding']

/** resultsJson is free-text from the CMS — never let a bad row break the ledger. */
function readResults(resultsJson: string): Result[] {
  try {
    const parsed = JSON.parse(resultsJson)
    if (!Array.isArray(parsed)) return []
    return parsed.filter((r): r is Result => Boolean(r && r.value && r.label))
  } catch {
    return []
  }
}

const pad = (n: number) => String(n).padStart(2, '0')

export function CaseStudyDarkShowcase({ studies }: { studies: CaseStudyItem[] }) {
  const liveStudies = useStrapiData<CaseStudyItem[]>(fetchCaseStudies, studies)
  const [activeCategory, setActiveCategory] = useState<string>('All Work')

  const filtered =
    activeCategory === 'All Work'
      ? liveStudies
      : liveStudies.filter((s) => s.category === activeCategory)

  const visible = filtered.slice(0, 5)
  const [lead, ...rest] = visible

  const countFor = (cat: string) =>
    cat === 'All Work'
      ? liveStudies.length
      : liveStudies.filter((s) => s.category === cat).length

  return (
    <SectionShell
      index="02"
      label="Work"
      tone="tint"
      title={
        <>
          Growth dossiers scored on{' '}
          <span className="t-editorial">numbers, not adjectives.</span>
        </>
      }
      lede="Filter the archive by discipline. Every file carries the client, the brief, and the metrics we were paid to move — read straight from the reporting stack, not a slide deck."
      aside={<ArrowLink href="/case-studies">Explore all case studies</ArrowLink>}
    >
      {/* Discipline filter — hairline tabs, the active one marked with a 2px signal rule. */}
      <div
        role="group"
        aria-label="Filter case studies by discipline"
        className="-mx-5 flex flex-wrap gap-x-7 gap-y-1 border-b border-line px-5 sm:-mx-8 sm:px-8"
      >
        {CATEGORIES.map((cat) => {
          const isActive = activeCategory === cat
          return (
            <button
              key={cat}
              type="button"
              aria-pressed={isActive}
              onClick={() => setActiveCategory(cat)}
              className={`focus-ring -mb-px flex items-baseline gap-2 border-b-2 px-0.5 py-3 font-display text-[0.6875rem] font-bold uppercase tracking-[0.14em] transition-colors duration-200 ease-editorial ${
                isActive
                  ? 'border-signal-deep text-ink-900'
                  : 'border-transparent text-ink-500 hover:border-line-strong hover:text-ink-900'
              }`}
            >
              <span>{cat}</span>
              <span className={`t-num text-[0.625rem] ${isActive ? 'text-ink-500' : 'text-ink-400'}`}>
                {pad(countFor(cat))}
              </span>
            </button>
          )
        })}
      </div>

      {/* Lead dossier */}
      {lead && (
        <Link
          href={getCaseStudyHref(lead.slug)}
          className="focus-ring group mt-10 grid border-l-2 border-line bg-paper transition-colors duration-200 ease-editorial hover:border-l-signal-deep lg:grid-cols-12"
        >
          <div className="p-6 sm:p-10 lg:col-span-7">
            <div className="flex flex-wrap items-center gap-3">
              <Tag>Flagship win</Tag>
              <span className="t-label text-ink-500">{lead.clientName}</span>
            </div>

            <h3 className="t-display mt-6 text-[1.5rem] sm:text-[2rem]">{lead.title}</h3>

            <p className="t-body mt-4 text-sm">{lead.summary}</p>

            <span className="mt-7 inline-flex items-center gap-2 border-b border-line-strong pb-1 font-display text-[0.6875rem] font-bold uppercase tracking-[0.14em] text-ink-900 transition-colors duration-200 ease-editorial group-hover:border-signal-deep">
              Read full breakdown
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 ease-editorial group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </span>
          </div>

          <div className="flex flex-col border-t border-line lg:col-span-5 lg:border-l lg:border-t-0">
            <div className="t-label flex items-center gap-2 border-b border-line px-5 py-3">
              <span aria-hidden className="h-1.5 w-1.5 bg-signal" />
              Verified deltas
            </div>
            <div className="grid flex-1 grid-cols-2 gap-px bg-line">
              {readResults(lead.resultsJson)
                .slice(0, 4)
                .map((r) => (
                  <div key={r.label} className="flex flex-col justify-end bg-paper p-5">
                    <div className="t-num font-display text-[1.5rem] font-extrabold leading-none text-ink-900 sm:text-[1.75rem]">
                      {r.value}
                    </div>
                    <div className="mt-2 text-[0.6875rem] font-bold uppercase leading-snug tracking-[0.12em] text-ink-500">
                      {r.label}
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </Link>
      )}

      {/* Remaining dossiers — ruled rows, never cards */}
      {rest.length > 0 && (
        <div className="mt-px border border-line bg-paper">
          {rest.map((item, i) => {
            const results = readResults(item.resultsJson).slice(0, 2)
            return (
              <Link
                key={item.slug}
                href={getCaseStudyHref(item.slug)}
                className="focus-ring group grid gap-6 border-t border-line px-5 py-7 first:border-t-0 transition-colors duration-200 ease-editorial hover:bg-paper-2 sm:px-7 lg:grid-cols-12 lg:items-start"
              >
                <div className="flex items-start gap-3 lg:col-span-1">
                  <span className="t-num font-display text-[0.6875rem] font-bold text-ink-400">
                    {pad(i + 2)}
                  </span>
                  <span
                    aria-hidden
                    className="mt-1.5 h-1.5 w-1.5 shrink-0 border border-line-strong transition-colors duration-200 ease-editorial group-hover:border-signal-deep group-hover:bg-signal"
                  />
                </div>

                <div className="lg:col-span-6">
                  <div className="t-label">{item.clientName}</div>
                  <h3 className="t-display mt-2 text-lg leading-snug sm:text-xl">{item.title}</h3>
                  <p className="t-body mt-2 text-sm">{item.summary}</p>
                  <div className="mt-3 text-[0.6875rem] font-bold uppercase tracking-[0.14em] text-ink-400">
                    {item.category}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-5 lg:col-span-5">
                  {results.map((r) => (
                    <div key={r.label} className="border-l border-line pl-4">
                      <div className="t-num font-display text-xl font-extrabold text-ink-900 sm:text-2xl">
                        {r.value}
                      </div>
                      <div className="mt-1 text-[0.6875rem] font-bold uppercase leading-snug tracking-[0.12em] text-ink-500">
                        {r.label}
                      </div>
                    </div>
                  ))}
                </div>
              </Link>
            )
          })}
        </div>
      )}

      {visible.length === 0 && (
        <div className="mt-10 flex flex-wrap items-center justify-between gap-5 border border-line bg-paper px-6 py-8">
          <p className="t-body text-sm">
            No dossier filed under{' '}
            <span className="font-bold text-ink-900">{activeCategory}</span> in this cut of the
            archive.
          </p>
          <button
            type="button"
            onClick={() => setActiveCategory('All Work')}
            className="focus-ring btn btn-ghost"
          >
            Show all work
          </button>
        </div>
      )}
    </SectionShell>
  )
}
