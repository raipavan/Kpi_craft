'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowUpRight, TrendingUp } from 'lucide-react'

interface CaseStudyItem {
  slug: string
  title: string
  clientName: string
  category: string
  summary: string
  resultsJson: string
}

export function CaseStudyDarkShowcase({ studies }: { studies: CaseStudyItem[] }) {
  const [activeCategory, setActiveCategory] = useState<string>('All Work')

  const categories = ['All Work', 'UI/UX Design', 'Digital Marketing', 'SEO & Content', 'Branding']

  const filtered = activeCategory === 'All Work'
    ? studies
    : studies.filter((s) => s.category === activeCategory)

  return (
    <section className="w-full py-20 px-4 sm:px-6 lg:px-8 bg-slate-950">
      <div className="max-w-7xl mx-auto rounded-3xl bg-slate-900/90 border border-white/10 p-8 sm:p-12 md:p-16">
        
        {/* Section Header matching Boostim */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-lime-400">Featured Portfolio</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white leading-tight">
              Real-world examples of how we have helped companies achieve their marketing objectives.
            </h2>
          </div>
          <Link
            href="/case-studies"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-lime-400 hover:text-lime-300 transition-colors"
          >
            <span>All 20+ Case Studies</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Filter Pills matching Boostim Category bar */}
        <div className="flex flex-wrap items-center gap-2 pb-8 border-b border-slate-800">
          {categories.map((cat) => {
            const count = cat === 'All Work' ? studies.length : studies.filter((s) => s.category === cat).length
            const isSelected = activeCategory === cat

            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-lime-400 text-slate-950 shadow-md shadow-lime-500/20'
                    : 'bg-slate-800/80 text-slate-300 hover:bg-slate-700/80 hover:text-white'
                }`}
              >
                {cat} [{count}]
              </button>
            )
          })}
        </div>

        {/* Case Studies Grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.slice(0, 6).map((item) => {
            let results: { label: string; value: string }[] = []
            try {
              results = JSON.parse(item.resultsJson)
            } catch {}

            return (
              <Link
                key={item.slug}
                href={`/case-studies/${item.slug}`}
                className="rounded-2xl bg-slate-950/80 border border-white/5 p-6 flex flex-col justify-between hover:border-lime-500/40 hover:-translate-y-1 transition-all duration-200 group"
              >
                <div>
                  <div className="flex items-center justify-between text-xs mb-4">
                    <span className="text-slate-400 font-semibold">{item.clientName}</span>
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-slate-800 text-lime-400">
                      {item.category}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-white group-hover:text-lime-400 transition-colors leading-snug">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-xs text-slate-400 line-clamp-2">
                    {item.summary}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-900 space-y-3">
                  {/* Results row */}
                  <div className="grid grid-cols-2 gap-2">
                    {results.slice(0, 2).map((res, idx) => (
                      <div key={idx} className="bg-slate-900/90 rounded-xl p-2.5 border border-white/5">
                        <div className="text-[10px] text-slate-400">{res.label}</div>
                        <div className="text-sm font-black text-lime-400">{res.value}</div>
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center justify-between text-xs font-bold text-slate-300 group-hover:text-lime-400 pt-1">
                    <span>Read Full Breakdown</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </Link>
            )
          })}
        </div>

      </div>
    </section>
  )
}
