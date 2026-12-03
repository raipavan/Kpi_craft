'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowUpRight, ChevronLeft, ChevronRight, Sparkles, TrendingUp, CheckCircle2 } from 'lucide-react'
import { AnimatedCounter } from '@/components/ui/AnimatedCounter'
import { ScrollReveal } from '@/components/ui/ScrollReveal'

const WORK_COLLAGE_CARDS = [
  {
    title: 'WAVE AI — AUTONOMOUS SAAS LAUNCH',
    subtitle: 'AI Search Entity Graph + Bento Web App + Paid Acquisition',
    metric: '+540% Organic Pipeline',
    gradient: 'from-[#334155] via-[#334155] to-[#334155]',
    tags: ['AI Overview #1', '0.6s LCP', 'Next.js 15'],
  },
  {
    title: 'KANGAROO CARE — HEALTHCARE AUTHORITY',
    subtitle: '360° Performance Marketing & Local Search Dominance',
    metric: '4.9x Verified ROAS',
    gradient: 'from-[#334155] via-slate-900 to-[#334155]',
    tags: ['Hyper-Local SEO', 'Meta CAPI', 'Conversion UI'],
  },
  {
    title: 'FINFLOW — GLOBAL TREASURY OS',
    subtitle: 'Programmatic SEO Hub & Interactive Yield Calculator',
    metric: '420K+ Monthly Visits',
    gradient: 'from-[#334155] via-[#334155] to-[#334155]',
    tags: ['Programmatic SEO', 'B2B Fintech', '+388% CR'],
  },
  {
    title: 'LANCER CLOUD — TALENT MARKETPLACE',
    subtitle: 'Google Ads Quality Score 10/10 & Instant Match Funnel',
    metric: '-44% Acquisition CPA',
    gradient: 'from-[#334155] via-[#334155] to-[#334155]',
    tags: ['Paid Search', 'CRO Sprint', '+280% Signups'],
  },
]

const CLIENT_LOGOS = [
  { name: 'GOLDMAN SACHS', sector: 'Global Finance' },
  { name: 'TITAN WORLD', sector: 'Retail Enterprise' },
  { name: 'KANGAROO CARE', sector: 'Healthcare' },
  { name: 'WAVE AI CORP', sector: 'Generative AI' },
  { name: 'HELIOS LUXE', sector: 'D2C Commerce' },
  { name: 'MAPEI GLOBAL', sector: 'Industrial Tech' },
  { name: 'FINFLOW OS', sector: 'B2B Fintech' },
  { name: 'OVUM HOSPITALS', sector: 'Medical Network' },
  { name: 'ACE DESIGNERS', sector: 'Manufacturing' },
  { name: 'EMMVEE SOLAR', sector: 'Clean Energy' },
  { name: 'SANSERA ENG', sector: 'Precision Aero' },
  { name: 'STOCKIFY CLOUD', sector: 'SaaS Platform' },
  { name: 'CUTIS DERMA', sector: 'Healthcare' },
  { name: 'SNAPMINDS AI', sector: 'DeepTech' },
  { name: 'ATREUM HEALTH', sector: 'MedTech' },
  { name: 'PARAS GROUP', sector: 'Enterprise' },
]

const TESTIMONIALS = [
  {
    client: 'Wave AI Corporation',
    role: 'VP of Growth & Revenue',
    quote:
      'KPI Kraft rebuilt our entire digital presence around their 4D formula. Within 90 days we captured #1 Google AI Overview citations and scaled qualified demo bookings by 308%.',
  },
  {
    client: 'Kangaroo Care Hospitals',
    role: 'Chief Marketing Officer',
    quote:
      'Their combination of high-craft creative design and algorithmic paid search cut our patient acquisition cost by 42% while doubling monthly appointments across 4 cities.',
  },
  {
    client: 'FinFlow Treasury',
    role: 'Co-Founder & CEO',
    quote:
      'Most agencies deliver generic templates. KPI Kraft engineered a programmatic SEO engine and interactive bento architecture that now drives 420,000+ high-intent visits every month.',
  },
  {
    client: 'Lancer Marketplace',
    role: 'Head of Performance',
    quote:
      'From server-side GA4/CAPI attribution to sub-second landing pages, their senior growth pod operates like an elite in-house engineering and media buying team.',
  },
  {
    client: 'Helios Enterprise',
    role: 'Director of Digital',
    quote:
      'Unmatched transparency and execution velocity. Every campaign is backed by real-time SEO and ROAS telemetry.',
  },
]

export function DigikitSignatureSections() {
  const [handsRevealed, setHandsRevealed] = useState(false)
  const [testimonialIndex, setTestimonialIndex] = useState(0)

  const nextTestimonial = () => {
    setTestimonialIndex((prev) => (prev + 1) % TESTIMONIALS.length)
  }

  const prevTestimonial = () => {
    setTestimonialIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)
  }

  // Visible slice of 3 testimonials on desktop
  const visibleTestimonials = [
    TESTIMONIALS[testimonialIndex % TESTIMONIALS.length],
    TESTIMONIALS[(testimonialIndex + 1) % TESTIMONIALS.length],
    TESTIMONIALS[(testimonialIndex + 2) % TESTIMONIALS.length],
  ]

  return (
    <div className="bg-[#334155] text-white">
      
      {/* ====================================================================
          SECTION 5: ABOUT KPI KRAFT (Asymmetric 30% / 70% Split + 4D Formula)
         ==================================================================== */}
      <section
        id="about"
        className="w-full py-20 sm:py-28 px-4 sm:px-6 lg:px-8 border-b border-white/15"
      >
        <div className="w-[95%] max-w-[1360px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-[30%_70%] gap-10">
            
            {/* Left 30%: Stacked Display Title */}
            <div>
              <div className="text-[11px] font-mono uppercase tracking-[0.25em] text-[#FEDA15] mb-2">
                // Who We Are
              </div>
              <h2 className="font-display text-3xl sm:text-5xl font-black uppercase tracking-[0.14em] text-white leading-tight lg:w-[80%]">
                ABOUT KPI KRAFT
              </h2>
            </div>

            {/* Right 70%: Offset Editorial Block pushed down and shifted right matching digikit.in */}
            <div className="flex items-end pt-4 lg:pt-28">
              <ScrollReveal className="lg:w-[68%] lg:ml-[22%] space-y-5">
                <p className="text-base sm:text-lg text-slate-200 leading-relaxed font-medium">
                  Hey there! Since 2018, we&apos;ve helped ambitious brands cut through digital noise and turn search engines, AI Overviews, and paid media into compounding revenue assets.
                </p>
                <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
                  We operate on our proven <span className="text-[#FEDA15] font-bold">4D Formula: Design, Development, Digital Marketing, and Data</span>—combining award-winning Bento interfaces with technical SEO architecture and algorithmic ad scaling.
                </p>

                {/* Curved Yellow Digikit Arrow */}
                <div className="pt-2 flex items-center gap-4">
                  <svg
                    width="46"
                    height="30"
                    viewBox="0 0 54 36"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="text-[#FEDA15]"
                  >
                    <path
                      d="M2 28C14 28 28 24 48 6M48 6L34 5M48 6L46 20"
                      stroke="currentColor"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#FEDA15]">
                    Design • Development • Digital • Data
                  </span>
                </div>
              </ScrollReveal>
            </div>

          </div>

          {/* ================================================================
              SECTION 6: 4-COLUMN ANIMATED STATS COUNTERS (97+ / 485+ / 80% / 99,657+)
             ================================================================ */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 pt-20 mt-16 border-t border-white/10">
            <article className="space-y-1.5 p-4 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-[#FEDA15]/40 transition-colors">
              <div className="font-display text-3xl sm:text-5xl font-black text-white tracking-tight">
                <AnimatedCounter target={97} suffix="+" suffixClassName="text-[#FEDA15]" />
              </div>
              <div className="text-xs font-display font-bold uppercase tracking-[0.22em] text-slate-400">
                CLIENTS
              </div>
            </article>

            <article className="space-y-1.5 p-4 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-[#FEDA15]/40 transition-colors">
              <div className="font-display text-3xl sm:text-5xl font-black text-white tracking-tight">
                <AnimatedCounter target={485} suffix="+" suffixClassName="text-[#FEDA15]" />
              </div>
              <div className="text-xs font-display font-bold uppercase tracking-[0.22em] text-slate-400">
                PROJECTS
              </div>
            </article>

            <article className="space-y-1.5 p-4 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-[#FEDA15]/40 transition-colors">
              <div className="font-display text-3xl sm:text-5xl font-black text-white tracking-tight">
                <AnimatedCounter target={80} suffix="%" suffixClassName="text-[#FEDA15]" />
              </div>
              <div className="text-xs font-display font-bold uppercase tracking-[0.22em] text-slate-400">
                REPEAT BUSINESS
              </div>
            </article>

            <article className="space-y-1.5 p-4 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-[#FEDA15]/40 transition-colors">
              <div className="font-display text-3xl sm:text-5xl font-black text-white tracking-tight">
                <AnimatedCounter target={99657} suffix="+" suffixClassName="text-[#FEDA15]" />
              </div>
              <div className="text-xs font-display font-bold uppercase tracking-[0.22em] text-slate-400">
                HOURS OF CODE &amp; SEO
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* ====================================================================
          SECTION 7: SHOWCASING OUR WORK (Continuous Horizontal Collage Strip)
         ==================================================================== */}
      <section className="w-full py-20 border-b border-white/15 overflow-hidden">
        <div className="w-[95%] max-w-[1360px] mx-auto mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div className="text-[11px] font-mono uppercase tracking-[0.25em] text-[#FEDA15] mb-2">
              // Creative &amp; PerformanceReel
            </div>
            <h2 className="font-display text-2xl sm:text-4xl font-black uppercase tracking-[0.16em] text-white">
              SHOWCASING OUR WORK
            </h2>
          </div>
          <span className="text-xs font-mono text-slate-400">
            Hover strip to pause • Full-Funnel Campaigns
          </span>
        </div>

        {/* Continuous Horizontal Scrolling Collage Track */}
        <div className="w-full overflow-hidden select-none">
          <div className="animate-work-marquee flex items-stretch gap-6 px-4">
            {[...WORK_COLLAGE_CARDS, ...WORK_COLLAGE_CARDS].map((card, idx) => (
              <div
                key={idx}
                className={`w-[420px] sm:w-[540px] h-[250px] sm:h-[280px] rounded-2xl bg-gradient-to-br ${card.gradient} border border-white/15 hover:border-[#FEDA15] p-6 sm:p-8 flex flex-col justify-between shrink-0 shadow-2xl group transition-colors`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex flex-wrap gap-1.5">
                    {card.tags.map((t, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-2.5 py-0.5 rounded-full bg-[#334155]/50 border border-white/10 text-[10px] font-mono text-[#FEDA15]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <span className="px-3 py-1 rounded-full bg-[#FEDA15] text-[#334155] font-display font-black text-xs">
                    {card.metric}
                  </span>
                </div>

                <div className="space-y-1.5">
                  <h3 className="font-display text-xl sm:text-2xl font-black text-white tracking-wide group-hover:text-[#FEDA15] transition-colors">
                    {card.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 font-medium">
                    {card.subtitle}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-white/10 text-[11px] font-mono text-slate-400">
                  <span>KPI KRAFT STUDIO PRODUCTION</span>
                  <Link
                    href="/case-studies"
                    className="inline-flex items-center gap-1 text-[#FEDA15] font-bold hover:underline"
                  >
                    <span>INSPECT WORK</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ====================================================================
          SECTION 8: INTERACTIVE HANDS / "LET'S WORK TOGETHER" HOVER-REVEAL STAGE
         ==================================================================== */}
      <section
        onClick={() => setHandsRevealed(!handsRevealed)}
        className="group relative w-full h-[560px] sm:h-[680px] bg-[#334155] overflow-hidden border-b border-white/15 flex items-center justify-center cursor-pointer select-none"
      >
        {/* Subtle radial yellow aura */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(254,218,21,0.14)_0%,transparent_65%)] pointer-events-none"></div>

        {/* Prompt Pill at Top */}
        <div className="absolute top-8 left-1/2 -translate-x-1/2 z-40">
          <span className="px-4 py-1.5 rounded-full bg-[#334155] border border-[#FEDA15]/40 text-[11px] font-mono uppercase tracking-[0.22em] text-[#FEDA15] shadow-lg">
            ✦ Hover or Click Stage to Unlock Collaboration ✦
          </span>
        </div>

        {/* TOP-LEFT CONVERGING SCULPTURAL HAND / WING (Slides diagonally up-left on group-hover) */}
        <div
          className={`absolute z-30 left-[12%] sm:left-[22%] top-[18%] sm:top-[22%] w-[280px] sm:w-[440px] transition-all duration-700 ease-out pointer-events-none ${
            handsRevealed
              ? '-translate-x-[85%] -translate-y-[75%] opacity-45'
              : 'group-hover:-translate-x-[85%] group-hover:-translate-y-[75%] group-hover:opacity-45'
          }`}
        >
          <div className="rounded-3xl bg-gradient-to-br from-[#334155] via-[#334155] to-[#334155] border-2 border-[#FEDA15]/50 p-6 sm:p-8 shadow-[0_25px_70px_rgba(0,0,0,0.85)] rotate-[-8deg]">
            <div className="flex items-center justify-between mb-3">
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#FEDA15]">
                // YOUR BRAND AMBITION
              </span>
              <Sparkles className="w-4 h-4 text-[#FEDA15]" />
            </div>
            <div className="font-display text-2xl sm:text-3xl font-black text-white uppercase tracking-wider">
              SCALE REVENUE &amp; DOMINATE SEARCH
            </div>
            <div className="mt-4 flex items-center gap-2 text-xs text-slate-300">
              <span className="w-2.5 h-2.5 rounded-full bg-[#FEDA15]"></span>
              <span>Ready to break past growth plateaus</span>
            </div>
          </div>
        </div>

        {/* BOTTOM-RIGHT CONVERGING SCULPTURAL HAND / WING (Slides diagonally down-right on group-hover) */}
        <div
          className={`absolute z-20 right-[12%] sm:right-[22%] bottom-[16%] sm:bottom-[20%] w-[280px] sm:w-[440px] transition-all duration-700 ease-out pointer-events-none ${
            handsRevealed
              ? 'translate-x-[75%] translate-y-[65%] opacity-45'
              : 'group-hover:translate-x-[75%] group-hover:translate-y-[65%] group-hover:opacity-45'
          }`}
        >
          <div className="rounded-3xl bg-gradient-to-tl from-[#FEDA15] via-[#FFB800] to-[#FEDA15] text-[#334155] p-6 sm:p-8 shadow-[0_25px_70px_rgba(254,218,21,0.25)] rotate-[6deg]">
            <div className="flex items-center justify-between mb-3">
              <span className="text-[10px] font-mono uppercase tracking-widest font-bold text-[#334155]">
                // KPI KRAFT 4D POD
              </span>
              <TrendingUp className="w-4 h-4 text-[#334155]" />
            </div>
            <div className="font-display text-2xl sm:text-3xl font-black text-[#334155] uppercase tracking-wider">
              AI SEO + BENTO CRO + PAID ROAS
            </div>
            <div className="mt-4 flex items-center gap-2 text-xs font-bold text-[#334155]">
              <CheckCircle2 className="w-4 h-4" />
              <span>Sub-second execution in 14-day sprints</span>
            </div>
          </div>
        </div>

        {/* CENTER HIDDEN REVEAL STAGE (Scales from 50% opacity-0 to 100% opacity-100 on group-hover) */}
        <div
          className={`relative z-30 max-w-4xl mx-auto px-6 text-center space-y-6 transition-all duration-700 ease-out ${
            handsRevealed
              ? 'scale-100 opacity-100'
              : 'scale-50 opacity-0 group-hover:scale-100 group-hover:opacity-100'
          }`}
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#334155] text-[#FEDA15] text-xs font-display font-black uppercase tracking-[0.2em]">
            <Image src="/images/logo.png" alt="KPI Kraft" width={18} height={18} />
            <span>Unstoppable Partnership</span>
          </div>

          <h2 className="font-display text-4xl sm:text-6xl md:text-7xl font-black uppercase tracking-[0.12em] text-white leading-none">
            LET&apos;S WORK <span className="text-[#FEDA15]">TOGETHER</span>
          </h2>

          <p className="text-sm sm:text-base text-slate-300 max-w-xl mx-auto">
            Deploy a dedicated senior growth pod to re-engineer your search rankings, conversion rates, and paid acquisition pipeline.
          </p>

          <div className="pt-2">
            <Link
              href="/contact"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-2.5 px-10 py-4 rounded-full bg-[#FEDA15] hover:bg-[#FFB800] text-[#334155] font-display font-black text-xs uppercase tracking-[0.22em] shadow-[0_15px_40px_rgba(254,218,21,0.4)] transition-transform hover:scale-105"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight className="w-4 h-4 stroke-[3]" />
            </Link>
          </div>
        </div>

        {/* TWO TILTED PHOTO CARDS FANNING OUT ON THE RIGHT ON HOVER (matching digikit.in -rotate-[38deg] and -rotate-[12deg]) */}
        <div
          className={`hidden lg:block absolute right-16 top-20 w-64 rounded-2xl bg-[#334155] border-2 border-[#FEDA15] p-4 shadow-2xl transition-all duration-700 delay-100 pointer-events-none ${
            handsRevealed
              ? 'opacity-100 -rotate-[24deg] translate-x-0'
              : 'opacity-0 translate-x-24 rotate-0 group-hover:opacity-100 group-hover:-rotate-[24deg] group-hover:translate-x-0'
          }`}
        >
          <div className="text-[10px] font-mono text-[#FEDA15] uppercase">Verified Result #01</div>
          <div className="text-xl font-display font-black text-white mt-1">+540% Organic Traffic</div>
          <div className="text-[11px] text-slate-300 mt-1">Wave AI • 90-Day Sprint</div>
        </div>

        <div
          className={`hidden lg:block absolute right-20 bottom-20 w-64 rounded-2xl bg-[#334155] border-2 border-[#FEDA15] p-4 shadow-2xl transition-all duration-700 delay-200 pointer-events-none ${
            handsRevealed
              ? 'opacity-100 -rotate-[10deg] translate-x-0'
              : 'opacity-0 translate-x-24 rotate-0 group-hover:opacity-100 group-hover:-rotate-[10deg] group-hover:translate-x-0'
          }`}
        >
          <div className="text-[10px] font-mono text-[#FEDA15] uppercase">Verified Result #02</div>
          <div className="text-xl font-display font-black text-white mt-1">+308% Conversion Rate</div>
          <div className="text-[11px] text-slate-300 mt-1">Bento UI &amp; CRO Architecture</div>
        </div>
      </section>

      {/* ====================================================================
          SECTION 9: CLIENTS & COLLABORATIONS (35% / 65% Split + 16 Logo Grid)
         ==================================================================== */}
      <section className="w-full py-20 sm:py-28 px-4 sm:px-6 lg:px-8 border-b border-white/15">
        <div className="w-[95%] max-w-[1360px] mx-auto space-y-16">
          
          {/* Top 35% / 65% Editorial Split */}
          <div className="grid grid-cols-1 lg:grid-cols-[35%_65%] gap-10">
            <div>
              <div className="text-[11px] font-mono uppercase tracking-[0.25em] text-[#FEDA15] mb-2">
                // Trusted By Category Leaders
              </div>
              <h2 className="font-display text-3xl sm:text-5xl font-black uppercase tracking-[0.14em] text-white leading-tight">
                CLIENTS &amp; COLLABORATIONS
              </h2>
            </div>

            <div className="flex items-end lg:pt-20">
              <div className="lg:w-[75%] lg:ml-[15%] space-y-4">
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-medium">
                  From high-velocity venture startups to global enterprises like Goldman Sachs, Titan, and Kangaroo Care, we partner with decision-makers who demand measurable pipeline growth.
                </p>
                <svg
                  width="44"
                  height="28"
                  viewBox="0 0 54 36"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="text-[#FEDA15]"
                >
                  <path
                    d="M2 28C14 28 28 24 48 6M48 6L34 5M48 6L46 20"
                    stroke="currentColor"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </div>
          </div>

          {/* 4-Column Client Logo Grid (Greyscale default -> Solid Yellow/White on Hover matching digikit.in) */}
          <div className="grid grid-cols-2 sm:grid-cols-4 border-t border-l border-white/10">
            {CLIENT_LOGOS.map((logo) => (
              <div
                key={logo.name}
                className="group h-28 sm:h-32 border-r border-b border-white/10 p-4 flex flex-col items-center justify-center text-center transition-all duration-300 hover:bg-[#FEDA15]"
              >
                <span className="font-display text-sm sm:text-base font-black tracking-[0.18em] text-slate-400 group-hover:text-[#334155] transition-colors">
                  {logo.name}
                </span>
                <span className="text-[10px] font-mono uppercase tracking-widest text-slate-600 group-hover:text-[#334155]/80 mt-1 transition-colors">
                  {logo.sector}
                </span>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ====================================================================
          SECTION 10: TESTIMONIALS CAROUSEL (Oversized Yellow Quote + < > Chevrons)
         ==================================================================== */}
      <section className="w-full py-20 sm:py-28 px-4 sm:px-6 lg:px-8 border-b border-white/15">
        <div className="w-[95%] max-w-[1360px] mx-auto space-y-12">
          
          {/* Header with Curved Yellow Arrow */}
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-4">
              <h2 className="font-display text-3xl sm:text-5xl font-black uppercase tracking-[0.16em] text-white">
                TESTIMONIALS
              </h2>
              <svg
                width="44"
                height="28"
                viewBox="0 0 54 36"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="text-[#FEDA15]"
              >
                <path
                  d="M2 28C14 28 28 24 48 6M48 6L34 5M48 6L46 20"
                  stroke="currentColor"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            {/* Large < and > Chevron Navigation Buttons matching digikit.in */}
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={prevTestimonial}
                aria-label="Previous testimonial"
                className="w-12 h-12 rounded-full border border-white/20 hover:bg-[#FEDA15] hover:text-[#334155] hover:border-[#FEDA15] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                type="button"
                onClick={nextTestimonial}
                aria-label="Next testimonial"
                className="w-12 h-12 rounded-full border border-white/20 hover:bg-[#FEDA15] hover:text-[#334155] hover:border-[#FEDA15] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>
          </div>

          {/* 3-Column Testimonial Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {visibleTestimonials.map((item, idx) => (
              <div
                key={`${item.client}-${idx}`}
                className="rounded-2xl bg-white/[0.03] border border-white/10 hover:border-[#FEDA15] p-8 flex flex-col justify-between space-y-6 transition-all duration-300"
              >
                <div className="space-y-4">
                  {/* Giant Yellow Quote Mark (text-7xl matching digikit.in) */}
                  <div className="font-serif text-7xl leading-none text-[#FEDA15] select-none">
                    &ldquo;
                  </div>
                  <p className="text-sm sm:text-base text-slate-200 leading-relaxed font-medium">
                    {item.quote}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/10">
                  <div className="font-display font-black text-sm uppercase tracking-wider text-[#FEDA15]">
                    {item.client}
                  </div>
                  <div className="text-xs text-slate-400 mt-0.5">{item.role}</div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ====================================================================
          SECTION 11: ASK US TO PITCH (Asymmetric 30% / 70% Split)
         ==================================================================== */}
      <section className="w-full py-20 sm:py-24 px-4 sm:px-6 lg:px-8">
        <div className="w-[95%] max-w-[1360px] mx-auto grid grid-cols-1 lg:grid-cols-[35%_65%] gap-10">
          
          <div className="space-y-2">
            <h3 className="font-display text-2xl sm:text-4xl font-black uppercase tracking-[0.14em] text-white leading-tight">
              WANT TO SEE WHAT WE CAN DO?
            </h3>
            <div className="font-display text-2xl sm:text-3xl font-black text-[#FEDA15] tracking-wide">
              Ask us to pitch
            </div>
          </div>

          <div className="flex items-end lg:pt-16">
            <div className="lg:w-[68%] lg:ml-[22%] space-y-5">
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-medium">
                Challenge our senior squad with your toughest acquisition or organic ranking bottleneck. We&apos;ll assemble a custom 360° &amp; 4D growth blueprint tailored to your category before you commit a dime.
              </p>
              <div className="flex items-center gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#FEDA15] hover:bg-[#FFB800] text-[#334155] font-display font-black text-xs uppercase tracking-[0.2em] transition-all"
                >
                  <span>Request a Custom Pitch</span>
                  <ArrowUpRight className="w-4 h-4 stroke-[3]" />
                </Link>
              </div>
            </div>
          </div>

        </div>
      </section>

    </div>
  )
}
