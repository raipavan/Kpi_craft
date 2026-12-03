'use client'

import Link from 'next/link'
import { Play, ArrowUpRight } from 'lucide-react'
import { AnimatedCounter } from '@/components/ui/AnimatedCounter'
import { PixelChevronAccent } from '@/components/ui/PixelChevronAccent'

export function HowWeWorkShowcase() {
  return (
    <section className="w-full py-20 px-4 sm:px-6 lg:px-8 bg-[#334155] relative overflow-hidden">
      {/* Subtle Pixel-Logo Decorative Accent in Corner */}
      <div className="hidden lg:block absolute right-10 top-10 opacity-25">
        <PixelChevronAccent variant="gold" size="lg" />
      </div>

      <div className="max-w-6xl mx-auto space-y-12 relative z-10">
        
        {/* Section Headline */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-xl space-y-3">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-display font-bold uppercase tracking-wider bg-[#FEDA15] text-[#334155]">
              Our Methodology
            </span>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white leading-tight">
              Provide the best service with out of the box ideas
            </h2>
          </div>
          <p className="max-w-md text-sm text-slate-300 leading-relaxed font-medium">
            We are a dedicated team of growth engineers, technical SEOs, and design specialists dedicated to helping businesses succeed in the generative digital world.
          </p>
        </div>

        {/* 2-Column Split: 920+ Finished Projects Card + Video Showcase Banner */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          
          {/* Left Card: 920+ Projects Finished Superbly */}
          <div className="md:col-span-4 rounded-3xl bg-[#334155]/30 border border-slate-800 hover:border-[#FEDA15] transition-colors p-8 flex flex-col justify-between relative overflow-hidden shadow-xl">
            <div className="absolute top-0 right-0 w-48 h-48 bg-[#FEDA15]/10 blur-2xl pointer-events-none rounded-full"></div>
            
            <div>
              <div className="text-5xl sm:text-6xl font-display font-black text-white tracking-tight">
                <AnimatedCounter target={920} suffix="+" suffixClassName="text-[#FEDA15]" />
              </div>
              <p className="mt-3 text-sm font-medium text-slate-300">
                Projects finished superbly across enterprise SEO, paid acquisition &amp; conversion architecture.
              </p>
            </div>

            {/* Avatar group + Add trigger */}
            <div className="mt-8 pt-6 border-t border-slate-800 flex items-center gap-3">
              <div className="flex -space-x-2 overflow-hidden">
                <div className="inline-block h-10 w-10 rounded-full ring-2 ring-[#334155] bg-[#FEDA15] text-[#334155] flex items-center justify-center font-bold text-xs">AR</div>
                <div className="inline-block h-10 w-10 rounded-full ring-2 ring-[#334155] bg-[#334155] text-white flex items-center justify-center font-bold text-xs">ER</div>
                <div className="inline-block h-10 w-10 rounded-full ring-2 ring-[#334155] bg-slate-700 text-slate-200 flex items-center justify-center font-bold text-xs">MV</div>
                <div className="inline-block h-10 w-10 rounded-full ring-2 ring-[#334155] bg-[#FFB800] text-[#334155] flex items-center justify-center font-bold text-xs">SK</div>
              </div>
              <div className="w-10 h-10 rounded-full bg-slate-800 border border-white/10 flex items-center justify-center text-[#FEDA15] text-xs font-bold">
                +24
              </div>
              <span className="text-xs font-semibold text-slate-300">Senior Pod Specialists</span>
            </div>
          </div>

          {/* Right Banner: HOW WE WORK Interactive Video Showcase Banner */}
          <div className="md:col-span-8 rounded-3xl bg-gradient-to-r from-[#334155] via-[#334155]/60 to-[#334155] border border-slate-800 hover:border-[#FEDA15]/60 transition-colors p-8 sm:p-12 relative overflow-hidden flex flex-col justify-between min-h-[320px] shadow-xl">
            <div className="absolute -right-6 -bottom-6 opacity-20">
              <PixelChevronAccent variant="gold" size="lg" />
            </div>

            <div className="relative z-10 flex items-center justify-between">
              <span className="px-3.5 py-1.5 rounded-full bg-[#334155]/50 border border-white/10 text-xs font-semibold text-[#FEDA15] tracking-wider uppercase">
                Culture &amp; Execution
              </span>
              <span className="text-xs text-[#FEDA15] font-mono font-bold">01 // 05</span>
            </div>

            <div className="relative z-10 my-8">
              <h3 className="font-display text-4xl sm:text-5xl font-black text-white tracking-widest uppercase">
                HOW WE WORK
              </h3>
              <p className="mt-2 text-sm text-slate-200 max-w-lg font-medium">
                Watch how our cross-functional squads move from sprint kickoff to deploying high-converting revenue channels in under 14 days.
              </p>
            </div>

            <div className="relative z-10 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <Link
                  href="/contact"
                  aria-label="Play how we work video"
                  className="w-14 h-14 rounded-full bg-[#FEDA15] hover:bg-[#FFB800] text-[#334155] flex items-center justify-center shadow-lg transition-transform hover:scale-110 cursor-pointer"
                >
                  <Play className="w-6 h-6 fill-current ml-0.5" />
                </Link>
                <div className="text-xs">
                  <div className="font-bold text-white">Watch Agency Tour</div>
                  <div className="text-slate-300">3 min sprint walkthrough</div>
                </div>
              </div>

              <Link
                href="/services"
                className="hidden sm:inline-flex items-center gap-1.5 text-xs font-bold text-[#FEDA15] hover:text-[#FFB800] transition-colors"
              >
                <span>Explore Full Playbook</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>

          </div>

        </div>

      </div>
    </section>
  )
}
