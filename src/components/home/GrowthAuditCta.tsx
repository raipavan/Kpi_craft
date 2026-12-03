'use client'

import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, MessageSquare, Sparkles } from 'lucide-react'

export function GrowthAuditCta() {
  return (
    <section className="relative w-full py-20 sm:py-28 bg-[#334155] text-white border-t border-b border-white/10 overflow-hidden">
      {/* Background Studio Photography with Dark Vignette */}
      <div className="absolute inset-0 -z-10">
        <Image
          src="/images/hero-studio.jpg"
          alt="Studio Workspace"
          fill
          className="object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#334155] via-[#334155]/90 to-[#334155]" />
      </div>

      <div className="relative w-[95%] max-w-4xl mx-auto text-center space-y-6">
        
        {/* Eyebrow */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono uppercase tracking-[0.22em] text-[#FEDA15]">
          <Sparkles className="w-3.5 h-3.5" />
          <span>FREE GROWTH AUDIT</span>
        </div>

        {/* Headline matching screenshot */}
        <h2 className="font-display text-3xl sm:text-5xl lg:text-6xl font-black text-white leading-tight">
          Ready to grow? Start with a free{' '}
          <span className="text-[#FEDA15]">growth audit.</span>
        </h2>

        {/* Subtext */}
        <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
          Tell us your website and WhatsApp number, a senior strategist replies within one business hour.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-7 sm:px-9 py-3.5 sm:py-4 rounded-full bg-[#FEDA15] hover:bg-[#FFB800] text-[#334155] font-display font-extrabold text-xs sm:text-sm uppercase tracking-wider transition-all shadow-xl shadow-[#FEDA15]/25 hover:scale-[1.02]"
          >
            <span>Get my free growth audit</span>
            <ArrowRight className="w-4 h-4" />
          </Link>

          <a
            href="https://wa.me/919876543210?text=Hello%20KPI%20Kraft,%20I%20would%20like%20a%20free%20growth%20audit."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 sm:px-8 py-3.5 sm:py-4 rounded-full bg-white/10 hover:bg-white/15 border border-white/20 text-white font-display font-bold text-xs sm:text-sm uppercase tracking-wider transition-all"
          >
            <MessageSquare className="w-4 h-4 text-emerald-400" />
            <span>WhatsApp us</span>
          </a>
        </div>

      </div>
    </section>
  )
}
