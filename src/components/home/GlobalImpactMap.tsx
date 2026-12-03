'use client'

import { Globe } from 'lucide-react'
import { AnimatedCounter } from '@/components/ui/AnimatedCounter'
import { PixelChevronAccent } from '@/components/ui/PixelChevronAccent'

export function GlobalImpactMap() {
  return (
    <section className="relative w-full py-24 px-4 sm:px-6 lg:px-8 bg-[#334155] overflow-hidden border-t border-slate-800">
      {/* Pixel-Chevron Motion Accents */}
      <div className="hidden md:block absolute left-8 top-12 opacity-20">
        <PixelChevronAccent variant="gold" size="md" />
      </div>
      <div className="hidden md:block absolute right-8 bottom-12 opacity-20">
        <PixelChevronAccent variant="gold" size="md" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10 space-y-12 text-center">
        
        <div className="max-w-3xl mx-auto space-y-4">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#FEDA15] text-[#334155]">
            <Globe className="w-3.5 h-3.5 text-[#334155]" />
            Global Performance Footprint
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white font-display">
            Worldwide Collaboration is the Key to Our Success
          </h2>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-medium">
            Partnering closely with ambitious leaders, our senior growth pods deliver high-velocity marketing pipelines across North America, Europe, and Asia-Pacific.
          </p>
        </div>

        {/* 3-Metric Animated Highlight Grid: 1500+ / 1000+ / 100+ */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8 max-w-4xl mx-auto">
          
          <div className="rounded-3xl bg-[#334155]/30 p-8 text-center space-y-2 border border-slate-800 hover:border-[#FEDA15] transition-all hover:-translate-y-1 shadow-lg">
            <div className="text-5xl sm:text-6xl font-black text-white tracking-tight font-display">
              <AnimatedCounter target={1500} suffix="+" suffixClassName="text-[#FEDA15]" />
            </div>
            <div className="text-sm font-bold text-white">Projects Done</div>
            <p className="text-xs text-slate-300">Technical SEO migrations, bento rebuilds &amp; creative sprint runs.</p>
          </div>

          <div className="rounded-3xl bg-[#334155]/30 p-8 text-center space-y-2 border border-slate-800 hover:border-[#FEDA15] transition-all hover:-translate-y-1 shadow-lg">
            <div className="text-5xl sm:text-6xl font-black text-white tracking-tight font-display">
              <AnimatedCounter target={1000} suffix="+" suffixClassName="text-[#FEDA15]" />
            </div>
            <div className="text-sm font-bold text-white">Happy Clients</div>
            <p className="text-xs text-slate-300">From high-velocity seed startups to public enterprise brands.</p>
          </div>

          <div className="rounded-3xl bg-[#334155]/30 p-8 text-center space-y-2 border border-slate-800 hover:border-[#FEDA15] transition-all hover:-translate-y-1 shadow-lg">
            <div className="text-5xl sm:text-6xl font-black text-white tracking-tight font-display">
              <AnimatedCounter target={100} suffix="+" suffixClassName="text-[#FEDA15]" />
            </div>
            <div className="text-sm font-bold text-white">Growth Specialists</div>
            <p className="text-xs text-slate-300">Dedicated SEO analysts, performance buyers &amp; conversion engineers.</p>
          </div>

        </div>

      </div>
    </section>
  )
}
