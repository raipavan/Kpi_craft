'use client'

import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, MessageSquare, Sparkles } from 'lucide-react'
import { ScrollReveal } from '@/components/ui/ScrollReveal'

export function GrowthAuditCta() {
  return (
    <section className="relative w-full py-16 sm:py-24 px-4 sm:px-6 bg-[#FFFFFF] overflow-hidden">
      <ScrollReveal direction="scale" className="max-w-6xl mx-auto">
        <div className="relative rounded-[32px] overflow-hidden bg-gradient-to-br from-[#283548] via-[#334155] to-[#1E293B] text-white border border-white/15 px-6 sm:px-14 py-16 sm:py-20 shadow-2xl">
          {/* Background Studio Photography with Soft Vignette */}
          <div className="absolute inset-0 pointer-events-none">
            <Image
              src="/images/hero-studio.jpg"
              alt="Studio Workspace"
              fill
              className="object-cover opacity-15"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#283548]/95 via-[#334155]/90 to-[#283548]/95" />
          </div>

          <div
            aria-hidden="true"
            className="absolute top-0 left-1/2 -translate-x-1/2 w-[520px] h-[220px] bg-[#FEDA15]/15 blur-3xl rounded-full pointer-events-none"
          />

          <div className="relative z-10 max-w-3xl mx-auto text-center space-y-6">
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/5 border border-white/15 text-xs font-mono uppercase tracking-[0.22em] text-[#FEDA15]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>FREE GROWTH AUDIT</span>
            </div>

            <h2 className="font-display text-3xl sm:text-5xl lg:text-6xl font-black text-white leading-tight">
              Ready to grow? Start with a free{' '}
              <span className="text-[#FEDA15]">growth audit.</span>
            </h2>

            <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
              Share your website and WhatsApp number—a senior growth strategist
              will reply with a custom teardown within one business hour.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
              <Link
                href="/contact"
                className="btn-sheen inline-flex items-center gap-2 px-7 sm:px-9 py-3.5 sm:py-4 rounded-full bg-[#FEDA15] hover:bg-[#FFB800] text-[#334155] font-display font-extrabold text-xs sm:text-sm uppercase tracking-wider transition-all shadow-xl shadow-[#FEDA15]/25 hover:scale-[1.02]"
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
        </div>
      </ScrollReveal>
    </section>
  )
}
