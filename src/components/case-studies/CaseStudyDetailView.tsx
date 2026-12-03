'use client'

import { useState, useEffect } from 'react'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { fetchCaseStudyBySlug } from '@/lib/strapi'
import type { CaseStudyData } from '@/lib/data'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import Link from 'next/link'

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
      <div className="min-h-screen flex flex-col bg-white text-[#334155]">
        <Navbar />
        <main className="flex-1 py-24 px-4 text-center text-sm text-[#374151]">
          Loading case study...
        </main>
        <Footer />
      </div>
    )
  }

  if (!study) {
    return (
      <div className="min-h-screen flex flex-col bg-white text-[#334155]">
        <Navbar />
        <main className="flex-1 py-24 px-4 text-center space-y-4">
          <h1 className="font-display text-2xl font-bold">Case Study Not Found</h1>
          <Link href="/case-studies" className="text-xs font-bold underline">
            Back to Case Studies
          </Link>
        </main>
        <Footer />
      </div>
    )
  }

  let results: { label: string; value: string }[] = []
  try {
    results = JSON.parse(study.resultsJson)
  } catch {}

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#334155]">
      <Navbar />
      <main className="flex-1 py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto space-y-12">
          
          <Link
            href="/case-studies"
            className="inline-flex items-center gap-2 text-xs font-display font-semibold text-[#374151] hover:text-[#334155] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Case Studies</span>
          </Link>

          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="px-3 py-1 rounded-full text-xs font-display font-bold bg-[#FEDA15] text-[#334155]">
                {study.category}
              </span>
              <span className="text-xs text-[#374151] font-semibold">
                {study.clientName} • {study.year}
              </span>
            </div>
            <h1 className="font-display text-3xl sm:text-5xl font-black text-[#334155] tracking-tight leading-tight">
              {study.title}
            </h1>
            <p className="text-lg text-[#374151] leading-relaxed font-medium">
              {study.summary}
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {results.map((r, idx) => (
              <div key={idx} className="rounded-2xl bg-[#F3F4F6] p-5 text-center border border-slate-200 shadow-sm">
                <div className="text-2xl sm:text-3xl font-display font-black text-[#334155]">{r.value}</div>
                <div className="mt-1 text-xs text-[#374151] font-medium">{r.label}</div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
            <div className="rounded-3xl bg-[#F3F4F6] p-8 border border-slate-200 shadow-sm space-y-3">
              <span className="text-xs font-display font-bold uppercase tracking-wider text-[#334155]">The Challenge</span>
              <h3 className="font-display text-xl font-bold text-[#334155]">Bottlenecks &amp; Acquisition Friction</h3>
              <p className="text-sm text-[#374151] leading-relaxed font-medium">
                {study.challenge}
              </p>
            </div>

            <div className="rounded-3xl bg-[#F3F4F6] p-8 border border-slate-200 shadow-sm space-y-3">
              <span className="text-xs font-display font-bold uppercase tracking-wider text-[#334155]">The Solution</span>
              <h3 className="font-display text-xl font-bold text-[#334155]">Engineered Strategy &amp; Execution</h3>
              <p className="text-sm text-[#374151] leading-relaxed font-medium">
                {study.solution}
              </p>
            </div>
          </div>

          <div className="rounded-3xl bg-[#334155] text-white p-8 sm:p-10 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-2xl border border-slate-800">
            <div>
              <h4 className="font-display text-xl font-bold">Achieve Similar Verified Growth for Your Business</h4>
              <p className="text-xs text-[#FEDA15] mt-1 font-medium">Book a free strategy audit with our senior squad.</p>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#FEDA15] hover:bg-[#FFB800] text-[#334155] font-display font-bold text-xs shadow-lg transition-all"
            >
              <span>Schedule Strategy Call</span>
              <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
            </Link>
          </div>

        </div>
      </main>
      <Footer />
    </div>
  )
}
