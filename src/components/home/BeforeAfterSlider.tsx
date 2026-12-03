'use client'

import { useState, useRef, useCallback } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import {
  ArrowLeftRight,
  ArrowUpRight,
  CheckCircle2,
  AlertTriangle,
  Zap,
  TrendingUp,
  Sparkles,
  Gauge,
} from 'lucide-react'
import { AnimatedCounter } from '@/components/ui/AnimatedCounter'
import { PixelChevronAccent } from '@/components/ui/PixelChevronAccent'

interface TransformationCase {
  id: string
  client: string
  industry: string
  beforeStats: {
    cr: string
    lcp: string
    serp: string
    bounce: string
    headline: string
    subtext: string
    painPoints: string[]
  }
  afterStats: {
    cr: string
    crLift: string
    lcp: string
    serp: string
    pipelineLift: string
    headline: string
    pillWord: string
    subtext: string
    wins: string[]
  }
}

const CASES: TransformationCase[] = [
  {
    id: 'wave-ai',
    client: 'Wave AI Platform',
    industry: 'B2B AI SaaS',
    beforeStats: {
      cr: '1.2%',
      lcp: '4.8s',
      serp: '#24 Avg Rank',
      bounce: '74% Bounce',
      headline: 'Welcome to Our AI Software Solutions Portal',
      subtext: 'We provide enterprise artificial intelligence tools for modern business workflows. Contact sales for a brochure.',
      painPoints: [
        'Generic stock template with buried value proposition',
        'Unoptimized 4.8s LCP failing Core Web Vitals',
        'Zero schema markup or AI Overview visibility',
      ],
    },
    afterStats: {
      cr: '4.9%',
      crLift: '+308% CR',
      lcp: '0.6s',
      serp: '#1 AI Overview',
      pipelineLift: '+$2.4M ARR',
      headline: 'Automate Enterprise Support with Autonomous',
      pillWord: 'AI Agents',
      subtext: 'Sub-second resolution architecture trusted by 450+ engineering teams. Deploy in 4 minutes with verified SOC2 guardrails.',
      wins: [
        'Bespoke Bento UI with interactive ROI preview above fold',
        '0.6s Edge SSR + JSON-LD entity graph cited #1 in Perplexity & Google AI',
        'Frictionless 1-click audit & demo funnel (+308% conversion rate)',
      ],
    },
  },
  {
    id: 'finflow',
    client: 'FinFlow Treasury',
    industry: 'Enterprise Fintech',
    beforeStats: {
      cr: '0.9%',
      lcp: '5.2s',
      serp: '#31 Avg Rank',
      bounce: '69% Bounce',
      headline: 'Global Corporate Cash Management Systems',
      subtext: 'Manage multi-currency accounts and accounting reports with our legacy portal.',
      painPoints: [
        'Wall-of-text layout causing 69% mobile drop-off',
        'Disconnected blog with zero commercial keyword intent',
        '6-field clunky contact form blocking CFO signups',
      ],
    },
    afterStats: {
      cr: '4.4%',
      crLift: '+388% CR',
      lcp: '0.5s',
      serp: 'Top 3 SERP',
      pipelineLift: '4.8x ROAS',
      headline: 'Command Global Liquidity in One Autonomous',
      pillWord: 'Treasury OS',
      subtext: 'Real-time multi-bank sweep automation, programmatic yield, and instant ERP reconciliation for high-growth CFOs.',
      wins: [
        'Slate Grey & Logo Yellow high-trust financial data bento cards',
        'Programmatic SEO hub capturing 420k+ monthly high-intent searches',
        'Interactive yield calculator driving $1.8M qualified pipeline',
      ],
    },
  },
  {
    id: 'lancer',
    client: 'Lancer Marketplace',
    industry: 'Talent Cloud',
    beforeStats: {
      cr: '1.7%',
      lcp: '3.9s',
      serp: '#18 Avg Rank',
      bounce: '64% Bounce',
      headline: 'Find Freelancers and Agencies Online',
      subtext: 'Browse thousands of profiles and post a job listing today.',
      painPoints: [
        'Cluttered directory grid overwhelming first-time buyers',
        'High paid-search CPA due to poor landing page quality score',
        'No social proof or verified velocity metrics above the fold',
      ],
    },
    afterStats: {
      cr: '5.6%',
      crLift: '+229% CR',
      lcp: '0.7s',
      serp: '10/10 Ad QS',
      pipelineLift: '-44% CPA',
      headline: 'Hire Vetted Principal Engineers in Under',
      pillWord: '24 Hours',
      subtext: 'AI-matched senior product squads with verified GitHub velocity, transparent retainers, and zero recruiting friction.',
      wins: [
        '10/10 Google Ads Quality Score cutting acquisition cost by 44%',
        'Interactive talent pod preview card with instant match trigger',
        '280% surge in enterprise hiring inquiries in 60 days',
      ],
    },
  },
]

export function BeforeAfterSlider() {
  const [sliderPos, setSliderPos] = useState(50)
  const [activeCaseIndex, setActiveCaseIndex] = useState(0)
  const [isDragging, setIsDragging] = useState(false)
  const containerRef = useRef<HTMLDivElement | null>(null)

  const currentCase = CASES[activeCaseIndex]

  const updatePosition = useCallback((clientX: number) => {
    const container = containerRef.current
    if (!container) return
    const rect = container.getBoundingClientRect()
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width))
    const percent = Math.max(4, Math.min(96, (x / rect.width) * 100))
    setSliderPos(percent)
  }, [])

  const handlePointerDown = () => {
    setIsDragging(true)
  }

  const handlePointerUp = () => {
    setIsDragging(false)
  }

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return
    updatePosition(e.clientX)
  }

  return (
    <section
      id="before-after"
      className="w-full py-24 px-4 sm:px-6 lg:px-8 bg-white border-t border-slate-200 relative overflow-hidden"
    >
      {/* Subtle Pixel-Chevron Brand Accents */}
      <div className="hidden lg:block absolute left-6 top-16 opacity-35">
        <PixelChevronAccent variant="mixed" size="md" />
      </div>
      <div className="hidden lg:block absolute right-8 bottom-20 opacity-30">
        <PixelChevronAccent variant="gold" size="md" />
      </div>

      <div className="max-w-6xl mx-auto space-y-12 relative z-10">
        
        {/* Header & Case Switcher */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-display font-bold uppercase tracking-wider bg-[#FEDA15] text-[#334155] shadow-sm">
              <ArrowLeftRight className="w-3.5 h-3.5" />
              <span>Interactive CRO &amp; UI Transformation Proof</span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#334155] leading-tight">
              Drag to Compare: Legacy Template vs.{' '}
              <span className="text-[#334155] underline decoration-[#FEDA15] decoration-4 underline-offset-4">
                KPI Kraft Bento
              </span>
            </h2>
            <p className="text-sm sm:text-base text-[#374151] font-medium">
              Slide the handle left and right to inspect how we re-engineer slow, generic websites into sub-second, high-converting growth engines.
            </p>
          </div>

          {/* Client Case Switcher Pills */}
          <div className="flex flex-wrap items-center gap-2 bg-[#F3F4F6] p-1.5 rounded-2xl border border-slate-200">
            {CASES.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveCaseIndex(idx)}
                className={`px-4 py-2 rounded-xl text-xs font-display font-bold transition-all cursor-pointer ${
                  activeCaseIndex === idx
                    ? 'bg-[#334155] text-[#FEDA15] shadow-md'
                    : 'text-[#374151] hover:text-[#334155]'
                }`}
              >
                {item.client}
              </button>
            ))}
          </div>
        </div>

        {/* Interactive Before/After Drag Viewport */}
        <div className="space-y-4">
          <div
            ref={containerRef}
            onPointerDown={(e) => {
              setIsDragging(true)
              updatePosition(e.clientX)
            }}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerLeave={handlePointerUp}
            className="relative w-full h-[580px] sm:h-[520px] rounded-2xl sm:rounded-3xl overflow-hidden border-2 border-[#334155] shadow-2xl select-none cursor-ew-resize touch-none"
          >
            {/* ============================================================
                LAYER 1 (BASE): AFTER — KPI KRAFT ENGINEERED BENTO (RIGHT SIDE)
               ============================================================ */}
            <div className="absolute inset-0 bg-[#334155] text-white p-4 sm:p-10 flex flex-col justify-between overflow-hidden">
              {/* Top Bar of After UI */}
              <div className="flex items-center justify-between border-b border-slate-800 pb-3 sm:pb-4 gap-2">
                <div className="flex items-center gap-2 sm:gap-3 min-w-0">
                  <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
                    <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-[#FEDA15]"></span>
                    <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-[#334155]"></span>
                    <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-emerald-400"></span>
                  </div>
                  <span className="px-2 sm:px-3 py-0.5 sm:py-1 rounded-full bg-[#334155]/50 border border-slate-800 text-[9px] sm:text-[11px] font-mono text-slate-300 truncate max-w-[140px] sm:max-w-none">
                    https://{currentCase.id}.com
                  </span>
                </div>

                <span className="px-2.5 sm:px-3.5 py-0.5 sm:py-1 rounded-full bg-[#FEDA15] text-[#334155] font-display font-black text-[10px] sm:text-xs uppercase tracking-wider shrink-0 shadow-lg">
                  AFTER • {currentCase.afterStats.cr}
                </span>
              </div>

              {/* Center Bento Mockup of After UI */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-3 sm:gap-6 my-auto py-2 sm:py-4 items-center">
                <div className="md:col-span-7 space-y-2 sm:space-y-4">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#334155] text-[#FEDA15] text-[10px] sm:text-[11px] font-bold">
                    <Sparkles className="w-3 h-3" />
                    <span>{currentCase.industry}</span>
                  </div>

                  <h3 className="font-display text-lg sm:text-3xl md:text-4xl font-extrabold text-white leading-tight">
                    {currentCase.afterStats.headline}{' '}
                    <span className="inline-block px-2 sm:px-3 py-0.5 rounded-full bg-[#FEDA15] text-[#334155] font-black text-sm sm:text-xl">
                      ✦ {currentCase.afterStats.pillWord}
                    </span>
                  </h3>

                  <p className="text-[11px] sm:text-sm text-slate-300 leading-relaxed max-w-xl line-clamp-2 sm:line-clamp-none">
                    {currentCase.afterStats.subtext}
                  </p>

                  <div className="flex flex-wrap items-center gap-2 pt-1 sm:pt-2">
                    <span className="px-3 sm:px-5 py-1.5 sm:py-2.5 rounded-full bg-[#FEDA15] text-[#334155] font-display font-black text-[10px] sm:text-xs shadow-lg">
                      Start Trial →
                    </span>
                    <span className="px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-[#334155]/60 border border-slate-700 text-white text-[10px] sm:text-xs font-semibold">
                      Live Demo
                    </span>
                  </div>
                </div>

                {/* Right Bento Metric Cards inside After UI */}
                <div className="md:col-span-5 grid grid-cols-2 gap-2 sm:gap-3">
                  <div className="rounded-xl sm:rounded-2xl bg-[#334155]/40 border border-[#FEDA15]/40 p-2.5 sm:p-4 space-y-0.5 sm:space-y-1">
                    <div className="text-[9px] sm:text-[10px] font-mono uppercase text-slate-300">Conversion</div>
                    <div className="text-xl sm:text-3xl font-display font-black text-[#FEDA15]">
                      {currentCase.afterStats.cr}
                    </div>
                    <div className="text-[10px] sm:text-[11px] text-emerald-400 font-bold flex items-center gap-1">
                      <TrendingUp className="w-3 h-3" />
                      {currentCase.afterStats.crLift}
                    </div>
                  </div>

                  <div className="rounded-xl sm:rounded-2xl bg-[#334155]/40 border border-slate-700 p-2.5 sm:p-4 space-y-0.5 sm:space-y-1">
                    <div className="text-[9px] sm:text-[10px] font-mono uppercase text-slate-300">Speed (LCP)</div>
                    <div className="text-xl sm:text-3xl font-display font-black text-white">
                      {currentCase.afterStats.lcp}
                    </div>
                    <div className="text-[10px] sm:text-[11px] text-[#FEDA15] font-bold flex items-center gap-1">
                      <Zap className="w-3 h-3" />
                      99/100 CWV
                    </div>
                  </div>

                  <div className="col-span-2 rounded-xl sm:rounded-2xl bg-[#334155]/40 border border-slate-800 p-2 sm:p-3 flex items-center justify-between">
                    <div>
                      <div className="text-[9px] sm:text-[10px] font-mono uppercase text-slate-400">Search Impact</div>
                      <div className="text-xs sm:text-sm font-display font-bold text-white">
                        {currentCase.afterStats.serp} • <span className="text-[#FEDA15]">{currentCase.afterStats.pipelineLift}</span>
                      </div>
                    </div>
                    <span className="px-2 py-0.5 rounded bg-[#FEDA15]/20 text-[#FEDA15] text-[9px] sm:text-[10px] font-bold">
                      VERIFIED
                    </span>
                  </div>
                </div>
              </div>

              {/* Bottom Wins Strip of After UI */}
              <div className="hidden sm:grid grid-cols-1 sm:grid-cols-3 gap-2 pt-2 border-t border-slate-800 text-[11px] text-slate-200">
                {currentCase.afterStats.wins.map((win, i) => (
                  <div key={i} className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#FEDA15] shrink-0" />
                    <span className="truncate">{win}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* ============================================================
                LAYER 2 (CLIPPED OVERLAY): BEFORE — LEGACY CLUTTERED TEMPLATE
               ============================================================ */}
            <div
              className="absolute inset-0 bg-[#E5E7EB] text-slate-700 p-4 sm:p-10 flex flex-col justify-between overflow-hidden"
              style={{
                clipPath: `inset(0 ${100 - sliderPos}% 0 0)`,
              }}
            >
              {/* Top Bar of Before UI */}
              <div className="flex items-center justify-between border-b border-slate-300 pb-3 sm:pb-4 gap-2">
                <div className="flex items-center gap-2 sm:gap-3 min-w-0">
                  <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
                    <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-slate-400"></span>
                    <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-slate-400"></span>
                    <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-slate-400"></span>
                  </div>
                  <span className="px-2 sm:px-3 py-0.5 sm:py-1 rounded bg-slate-300/80 text-[9px] sm:text-[11px] font-mono text-slate-600 truncate max-w-[140px] sm:max-w-none">
                    http://old.{currentCase.id}.com
                  </span>
                </div>

                <span className="px-2.5 sm:px-3.5 py-0.5 sm:py-1 rounded-full bg-rose-600 text-white font-display font-bold text-[10px] sm:text-xs uppercase tracking-wider shrink-0">
                  BEFORE • {currentCase.beforeStats.cr}
                </span>
              </div>

              {/* Center Cluttered Mockup of Before UI */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-3 sm:gap-6 my-auto py-2 sm:py-4 items-center opacity-85">
                <div className="md:col-span-7 space-y-2 sm:space-y-4">
                  <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-slate-300 text-slate-600 text-[10px] sm:text-[11px] font-mono">
                    Template Theme v1.0
                  </div>

                  <h3 className="font-sans text-base sm:text-2xl md:text-3xl font-bold text-slate-600 leading-snug">
                    {currentCase.beforeStats.headline}
                  </h3>

                  <p className="text-[11px] sm:text-sm text-slate-500 leading-relaxed max-w-xl line-clamp-2 sm:line-clamp-none">
                    {currentCase.beforeStats.subtext}
                  </p>

                  <div className="flex items-center gap-2 pt-1 sm:pt-2">
                    <span className="px-3 sm:px-4 py-1.5 sm:py-2 rounded bg-slate-400 text-white text-[10px] sm:text-xs font-medium">
                      Inquiry Form
                    </span>
                    <span className="text-[10px] sm:text-xs text-slate-500 underline">
                      Brochure
                    </span>
                  </div>
                </div>

                {/* Right Warning Diagnostics inside Before UI */}
                <div className="md:col-span-5 grid grid-cols-2 gap-2 sm:gap-3">
                  <div className="rounded-xl bg-slate-200 border border-slate-300 p-2.5 sm:p-4 space-y-0.5 sm:space-y-1">
                    <div className="text-[9px] sm:text-[10px] font-mono uppercase text-slate-500">Conversion</div>
                    <div className="text-xl sm:text-3xl font-bold text-rose-600">
                      {currentCase.beforeStats.cr}
                    </div>
                    <div className="text-[10px] sm:text-[11px] text-rose-600 font-semibold">
                      Funnel Drop-off
                    </div>
                  </div>

                  <div className="rounded-xl bg-slate-200 border border-slate-300 p-2.5 sm:p-4 space-y-0.5 sm:space-y-1">
                    <div className="text-[9px] sm:text-[10px] font-mono uppercase text-slate-500">Speed (LCP)</div>
                    <div className="text-xl sm:text-3xl font-bold text-slate-700">
                      {currentCase.beforeStats.lcp}
                    </div>
                    <div className="text-[10px] sm:text-[11px] text-rose-600 font-semibold flex items-center gap-1">
                      <Gauge className="w-3 h-3" />
                      Failed CWV
                    </div>
                  </div>

                  <div className="col-span-2 rounded-xl bg-slate-300/70 border border-slate-400/50 p-2 sm:p-3 flex items-center justify-between">
                    <div>
                      <div className="text-[9px] sm:text-[10px] font-mono uppercase text-slate-500">Visibility</div>
                      <div className="text-xs sm:text-sm font-bold text-slate-700">
                        {currentCase.beforeStats.serp}
                      </div>
                    </div>
                    <span className="px-2 py-0.5 rounded bg-rose-100 text-rose-700 text-[9px] sm:text-[10px] font-bold">
                      POOR
                    </span>
                  </div>
                </div>
              </div>

              {/* Bottom Pain Points Strip of Before UI */}
              <div className="hidden sm:grid grid-cols-1 sm:grid-cols-3 gap-2 pt-2 border-t border-slate-300 text-[11px] text-slate-600">
                {currentCase.beforeStats.painPoints.map((pt, i) => (
                  <div key={i} className="flex items-center gap-1.5">
                    <AlertTriangle className="w-3.5 h-3.5 text-rose-600 shrink-0" />
                    <span className="truncate">{pt}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* ============================================================
                LAYER 3: DRAGGABLE DIVIDER LINE & LOGO HANDLE
               ============================================================ */}
            <div
              className="absolute top-0 bottom-0 w-1 bg-[#FEDA15] shadow-[0_0_20px_rgba(254,218,21,0.9)] z-30 pointer-events-none"
              style={{ left: `${sliderPos}%` }}
            >
              {/* Handle Button */}
              <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 flex flex-col items-center gap-1 sm:gap-2">
                <div className="w-9 h-9 sm:w-12 sm:h-12 rounded-full bg-[#334155] border-2 border-[#FEDA15] shadow-2xl flex items-center justify-center p-1.5 sm:p-2">
                  <Image
                    src="/images/logo.png"
                    alt="Drag slider"
                    width={22}
                    height={22}
                    className="object-contain"
                  />
                </div>
                <span className="px-2 py-0.5 rounded-full bg-[#334155] text-[#FEDA15] border border-[#FEDA15]/50 text-[8px] sm:text-[9px] font-display font-black uppercase tracking-wider whitespace-nowrap shadow-md">
                  ◄ Drag ►
                </span>
              </div>
            </div>
          </div>

          {/* Accessible Range Input & Quick Preset Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-[#F3F4F6] px-5 py-3 rounded-2xl border border-slate-200">
            <div className="flex items-center gap-2 text-xs font-display font-bold text-[#334155]">
              <button
                type="button"
                onClick={() => setSliderPos(85)}
                className="px-3 py-1 rounded-lg bg-white border border-slate-200 hover:border-[#334155] transition-colors cursor-pointer"
              >
                View Before (Legacy)
              </button>
              <button
                type="button"
                onClick={() => setSliderPos(50)}
                className="px-3 py-1 rounded-lg bg-white border border-slate-200 hover:border-[#334155] transition-colors cursor-pointer"
              >
                50 / 50 Split
              </button>
              <button
                type="button"
                onClick={() => setSliderPos(15)}
                className="px-3 py-1 rounded-lg bg-[#334155] text-[#FEDA15] hover:bg-[#334155] transition-colors cursor-pointer"
              >
                View After (KPI Kraft)
              </button>
            </div>

            <div className="flex items-center gap-3 w-full sm:w-64">
              <span className="text-[11px] font-mono text-[#374151]">Before</span>
              <input
                type="range"
                min={4}
                max={96}
                value={sliderPos}
                onChange={(e) => setSliderPos(Number(e.target.value))}
                aria-label="Before and after redesign comparison slider"
                className="w-full accent-[#334155] cursor-pointer"
              />
              <span className="text-[11px] font-mono font-bold text-[#334155]">After</span>
            </div>
          </div>
        </div>

        {/* Bottom 3 Animated Counter Proof Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
          <div className="rounded-3xl bg-[#F3F4F6] p-6 border border-slate-200 flex items-center justify-between">
            <div>
              <div className="text-xs font-display font-bold uppercase tracking-wider text-[#334155]">
                Avg. Conversion Rate Lift
              </div>
              <div className="text-3xl sm:text-4xl font-display font-black text-[#334155] mt-1">
                <AnimatedCounter target={308} prefix="+" suffix="%" suffixClassName="text-[#334155]" />
              </div>
              <p className="text-xs text-[#374151] mt-1 font-medium">
                Verified across 40+ B2B &amp; SaaS bento redesigns
              </p>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-[#334155] text-[#FEDA15] flex items-center justify-center font-black">
              <TrendingUp className="w-6 h-6" />
            </div>
          </div>

          <div className="rounded-3xl bg-[#F3F4F6] p-6 border border-slate-200 flex items-center justify-between">
            <div>
              <div className="text-xs font-display font-bold uppercase tracking-wider text-[#334155]">
                Sub-Second LCP Speed
              </div>
              <div className="text-3xl sm:text-4xl font-display font-black text-[#334155] mt-1">
                <AnimatedCounter target={0.6} decimals={1} suffix="s" suffixClassName="text-[#334155]" />
              </div>
              <p className="text-xs text-[#374151] mt-1 font-medium">
                99/100 Core Web Vitals for instant SEO rank climbs
              </p>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-[#334155] text-[#FEDA15] flex items-center justify-center font-black">
              <Zap className="w-6 h-6" />
            </div>
          </div>

          <div className="rounded-3xl bg-[#334155] text-white p-6 border border-slate-800 flex items-center justify-between shadow-lg">
            <div className="space-y-2">
              <div className="text-xs font-display font-bold uppercase tracking-wider text-[#FEDA15]">
                Want a Custom UI Teardown?
              </div>
              <p className="text-xs text-slate-300 font-medium">
                Get a free side-by-side wireframe &amp; SEO audit of your current site in 48h.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 text-xs font-display font-black text-[#FEDA15] hover:text-[#FFB800] pt-1"
              >
                <span>Request Before/After Teardown</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}
