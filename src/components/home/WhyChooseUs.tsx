'use client'

import { Headphones, ShieldCheck, HeartHandshake, Users, Star } from 'lucide-react'
import { ScrollReveal } from '@/components/ui/ScrollReveal'
import { SpotlightCard } from '@/components/ui/SpotlightCard'

export function WhyChooseUs() {
  const pillars = [
    {
      num: '01',
      tag: 'LISTENING',
      title: 'We listen & understand',
      icon: Headphones,
      desc: 'We diagnose your business model, sales cycle, and margin constraints in detail before outlining a single channel recommendation.',
    },
    {
      num: '02',
      tag: 'HONESTY',
      title: 'We stand by our word',
      icon: ShieldCheck,
      desc: 'Zero over-promising or vanity metrics. You receive realistic revenue forecasts, clear ownership, and transparent KPI governance.',
    },
    {
      num: '03',
      tag: 'ETHICS',
      title: 'White-hat authority only',
      icon: HeartHandshake,
      desc: 'No brittle hacks or risky shortcuts. We deploy durable technical SEO, clean first-party tracking, and brand equity that compounds.',
    },
    {
      num: '04',
      tag: 'TEAMWORK',
      title: 'Senior integrated pod',
      icon: Users,
      desc: 'Operate with strategists, UI engineers, and paid media buyers in one Slack channel with rapid weekly execution cycles.',
    },
  ]

  return (
    <section
      id="about"
      className="relative w-full py-20 sm:py-28 bg-gradient-to-b from-[#334155] to-[#283548] text-white border-t border-b border-white/10"
    >
      <div className="w-[95%] max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Sticky Column (5 Cols) */}
        <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
          <ScrollReveal direction="left">
            <div className="space-y-5">
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.22em] text-[#FEDA15]">
                <span className="w-5 h-[2px] bg-[#FEDA15]" />
                <span>ABOUT KPI KRAFT • WHY CHOOSE US</span>
              </div>

              <h2 className="font-display text-3xl sm:text-5xl font-black text-white leading-tight">
                Why choose us over other digital marketing companies{' '}
                <span className="text-[#FEDA15]">in Bangalore?</span>
              </h2>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-normal">
                Most online marketing agencies hand every client the same rigid
                template. A B2B SaaS platform cannot be scaled like a D2C beauty
                brand—we tailor the architecture around how your buyers actually
                discover and purchase.
              </p>

              {/* Clean Trust Stamp */}
              <div className="p-4 rounded-2xl bg-white/[0.04] border border-white/15 flex flex-wrap items-center gap-4 text-xs font-mono">
                <div className="flex items-center gap-1.5 text-[#FEDA15] font-bold">
                  <Star className="w-4 h-4 fill-current" />
                  <span>98% Client Retention</span>
                </div>
                <span className="text-white/20">•</span>
                <span className="text-slate-200">Zero Long-Term Lock-In</span>
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* Right Column (7 Cols): Elevated Spotlight Pillar Cards */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon
            return (
              <ScrollReveal key={pillar.num} delayMs={idx * 90}>
                <SpotlightCard className="h-full rounded-3xl bg-[#283548]/80 border border-white/10 hover:border-[#FEDA15]/60 p-6 sm:p-7 transition-all duration-300 flex flex-col justify-between overflow-hidden shadow-xl">
                  {/* Subtle oversized background number */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none select-none absolute -top-2 right-4 font-display font-black text-6xl text-white/[0.04] group-hover:text-[#FEDA15]/10 transition-colors"
                  >
                    {pillar.num}
                  </span>

                  <div className="space-y-4 relative z-10">
                    <div className="flex items-center justify-between">
                      <div className="w-11 h-11 rounded-2xl bg-[#334155] border border-white/10 text-[#FEDA15] flex items-center justify-center group-hover:bg-[#FEDA15] group-hover:text-[#334155] group-hover:rotate-6 transition-all duration-300">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-[10px] font-mono tracking-widest text-slate-400">
                        {pillar.num} / {pillar.tag}
                      </span>
                    </div>

                    <h3 className="font-display font-bold text-lg text-white group-hover:text-[#FEDA15] transition-colors">
                      {pillar.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      {pillar.desc}
                    </p>
                  </div>
                </SpotlightCard>
              </ScrollReveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
