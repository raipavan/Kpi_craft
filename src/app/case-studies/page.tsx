'use client'

import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { store } from '@/lib/data'
import { fetchCaseStudies } from '@/lib/strapi'
import { useStrapiData } from '@/lib/useStrapiData'
import { getCaseStudyHref } from '@/components/home/CaseStudyDarkShowcase'
import { ArrowUpRight } from 'lucide-react'
import Link from 'next/link'

const INITIAL_CASES = store.caseStudies.filter((cs) => cs.published)

export default function CaseStudiesPage() {
  const caseStudies = useStrapiData(fetchCaseStudies, INITIAL_CASES)

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#334155]">
      <Navbar />
      <main className="flex-1 py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto space-y-16">
          
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-display font-bold uppercase tracking-wider bg-[#FEDA15] text-[#334155]">
              Verified Client Results
            </span>
            <h1 className="font-display text-4xl sm:text-6xl font-extrabold text-[#334155] tracking-tight">
              Case Studies &amp; Growth Proof
            </h1>
            <p className="text-[#374151] text-base sm:text-lg font-medium">
              Explore how KPI Kraft deploys technical AI SEO, high-converting bento UI redesigns, and algorithmic paid acquisition to scale enterprise revenue.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {caseStudies.map((cs) => {
              let results: { label: string; value: string }[] = []
              try { results = JSON.parse(cs.resultsJson) } catch {}

              return (
                <div
                  key={cs.slug}
                  className="rounded-3xl bg-[#F3F4F6] p-7 border border-slate-200 shadow-sm hover:shadow-xl hover:border-[#FEDA15] hover:-translate-y-1 transition-all flex flex-col justify-between group"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-[#374151] font-semibold">{cs.clientName}</span>
                      <span className="px-2.5 py-1 rounded-full text-[10px] font-display font-bold bg-[#334155] text-[#FEDA15]">
                        {cs.category}
                      </span>
                    </div>

                    <h2 className="font-display text-xl font-bold text-[#334155] group-hover:text-[#334155] transition-colors leading-snug">
                      {cs.title}
                    </h2>

                    <p className="text-xs text-[#374151] leading-relaxed font-medium">
                      {cs.summary}
                    </p>

                    <div className="pt-2 grid grid-cols-2 gap-2">
                      {results.slice(0, 4).map((r, idx) => (
                        <div key={idx} className="bg-white rounded-xl p-2.5 border border-slate-200">
                          <div className="text-[10px] text-[#374151]">{r.label}</div>
                          <div className="text-base font-display font-black text-[#334155]">{r.value}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-8 pt-4 border-t border-slate-200 flex items-center justify-between">
                    <Link
                      href={getCaseStudyHref(cs.slug)}
                      className="inline-flex items-center gap-1.5 text-xs font-display font-bold text-[#334155] group-hover:text-[#334155] transition-colors"
                    >
                      <span>Read Full Study</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#FEDA15] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </Link>
                    <span className="text-[10px] font-mono text-[#374151]/70">
                      Client Story
                    </span>
                  </div>
                </div>
              )
            })}
          </div>

        </div>
      </main>
      <Footer />
    </div>
  )
}
