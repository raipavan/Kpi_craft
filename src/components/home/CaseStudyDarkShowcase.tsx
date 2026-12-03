'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowUpRight, TrendingUp, Sparkles } from 'lucide-react'
import { fetchCaseStudies } from '@/lib/strapi'
import { useStrapiData } from '@/lib/useStrapiData'
import { store } from '@/lib/data'
import { ScrollReveal } from '@/components/ui/ScrollReveal'
import { SpotlightCard } from '@/components/ui/SpotlightCard'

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

export function CaseStudyDarkShowcase({ studies }: { studies: CaseStudyItem[] }) {
  const liveStudies = useStrapiData<CaseStudyItem[]>(fetchCaseStudies, studies)
  const [activeCategory, setActiveCategory] = useState<string>('All Work')

  const categories = ['All Work', 'Digital Marketing', 'UI/UX Design', 'SEO & Content', 'Branding']

  const filtered =
    activeCategory === 'All Work'
      ? liveStudies
      : liveStudies.filter((s) => s.category === activeCategory)

  return (
    <section className="w-full py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-[#283548] text-white border-b border-white/10">
      <div className="max-w-6xl mx-auto space-y-12">
        {/* Section Header */}
        <ScrollReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.22em] text-[#FEDA15]">
                <TrendingUp className="w-3.5 h-3.5" />
                <span>// Verified Client Transformations</span>
              </div>
              <h2 className="font-display text-3xl sm:text-5xl font-black tracking-tight text-white leading-tight">
                Real-world growth stories built on{' '}
                <span className="text-[#FEDA15]">measurable KPIs.</span>
              </h2>
            </div>

            <Link
              href="/case-studies"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/5 hover:bg-[#FEDA15] text-white hover:text-[#334155] border border-white/15 hover:border-[#FEDA15] text-xs font-display font-bold transition-all duration-200 shrink-0 self-start md:self-auto"
            >
              <span>Explore All Case Studies</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </ScrollReveal>

        {/* Interactive Category Filter Pills */}
        <div className="flex flex-wrap items-center gap-2 pb-6 border-b border-white/10">
          {categories.map((cat) => {
            const count =
              cat === 'All Work'
                ? liveStudies.length
                : liveStudies.filter((s) => s.category === cat).length
            const isSelected = activeCategory === cat

            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-display font-bold transition-all duration-200 cursor-pointer ${
                  isSelected
                    ? 'bg-[#FEDA15] text-[#334155] shadow-md shadow-[#FEDA15]/20'
                    : 'bg-[#334155]/70 text-slate-300 border border-white/10 hover:border-white/30 hover:text-white'
                }`}
              >
                {cat}{' '}
                <span className="opacity-70 font-mono text-[10px]">
                  [{count}]
                </span>
              </button>
            )
          })}
        </div>

        {/* Asymmetric Editorial Bento Case Studies Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          {filtered.slice(0, 5).map((item, idx) => {
            let results: { label: string; value: string }[] = []
            try {
              results = JSON.parse(item.resultsJson)
            } catch {}

            const isLeadFeature = idx === 0

            return (
              <ScrollReveal
                key={item.slug}
                delayMs={idx * 90}
                className={isLeadFeature ? 'lg:col-span-2' : ''}
              >
                <Link href={getCaseStudyHref(item.slug)} className="block h-full">
                  <SpotlightCard
                    className={`h-full rounded-3xl bg-[#334155]/75 border border-white/10 hover:border-[#FEDA15]/70 p-6 sm:p-8 transition-all duration-300 shadow-xl ${
                      isLeadFeature
                        ? 'grid grid-cols-1 lg:grid-cols-12 gap-8 items-center'
                        : 'flex flex-col justify-between space-y-6'
                    }`}
                  >
                    {/* Narrative Side */}
                    <div
                      className={`space-y-4 ${
                        isLeadFeature ? 'lg:col-span-7' : ''
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          {isLeadFeature && (
                            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#FEDA15] text-[#334155] text-[10px] font-display font-black uppercase tracking-wider">
                              <Sparkles className="w-3 h-3" />
                              <span>Flagship Win</span>
                            </span>
                          )}
                          <span className="text-xs font-mono font-bold text-slate-300">
                            {item.clientName}
                          </span>
                        </div>
                        <span className="px-3 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider bg-white/5 border border-white/10 text-[#FEDA15]">
                          {item.category}
                        </span>
                      </div>

                      <h3
                        className={`font-display font-extrabold text-white group-hover:text-[#FEDA15] transition-colors leading-snug ${
                          isLeadFeature
                            ? 'text-2xl sm:text-3xl'
                            : 'text-xl sm:text-2xl'
                        }`}
                      >
                        {item.title}
                      </h3>

                      <p className="text-xs sm:text-sm text-slate-300 leading-relaxed line-clamp-2">
                        {item.summary}
                      </p>

                      <div className="pt-2 inline-flex items-center gap-1.5 text-xs font-display font-bold text-[#FEDA15]">
                        <span>Read Full Breakdown</span>
                        <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      </div>
                    </div>

                    {/* Metrics Proof Side */}
                    <div
                      className={`${
                        isLeadFeature
                          ? 'lg:col-span-5 grid grid-cols-2 gap-3.5'
                          : 'grid grid-cols-2 gap-3 pt-4 border-t border-white/10'
                      }`}
                    >
                      {results
                        .slice(0, isLeadFeature ? 4 : 2)
                        .map((r, rIdx) => (
                          <div
                            key={rIdx}
                            className={`rounded-2xl p-4 border border-white/10 transition-colors ${
                              isLeadFeature
                                ? 'bg-[#283548]/90 group-hover:border-[#FEDA15]/40'
                                : 'bg-[#283548]/60'
                            }`}
                          >
                            <div
                              className={`font-display font-black text-[#FEDA15] ${
                                isLeadFeature ? 'text-2xl sm:text-3xl' : 'text-xl'
                              }`}
                            >
                              {r.value}
                            </div>
                            <div className="text-[11px] text-slate-300 mt-1 font-medium">
                              {r.label}
                            </div>
                          </div>
                        ))}
                    </div>
                  </SpotlightCard>
                </Link>
              </ScrollReveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
