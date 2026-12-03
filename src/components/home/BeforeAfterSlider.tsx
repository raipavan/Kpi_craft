'use client'

import { useCallback, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeftRight, ArrowRight, ArrowUpRight, TrendingUp, Zap } from 'lucide-react'
import { AnimatedCounter } from '@/components/ui/AnimatedCounter'
import { SectionShell } from '@/components/ui/SectionShell'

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

/** The handle never parks flush with the frame edge — the labels stay readable. */
const MIN = 4
const MAX = 96

const clampPos = (v: number) => Math.max(MIN, Math.min(MAX, v))

const cellLabel =
  'text-[0.625rem] font-bold uppercase leading-snug tracking-[0.14em] text-ink-500'

export function BeforeAfterSlider() {
  const [sliderPos, setSliderPos] = useState(50)
  const [activeCaseIndex, setActiveCaseIndex] = useState(0)
  const [isDragging, setIsDragging] = useState(false)
  const containerRef = useRef<HTMLDivElement | null>(null)

  const currentCase = CASES[activeCaseIndex]
  const legacyShare = Math.round(sliderPos)
  const rebuiltShare = 100 - legacyShare

  const updatePosition = useCallback((clientX: number) => {
    const container = containerRef.current
    if (!container) return
    const rect = container.getBoundingClientRect()
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width))
    setSliderPos(clampPos((x / rect.width) * 100))
  }, [])

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setIsDragging(true)
    updatePosition(e.clientX)
  }

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return
    updatePosition(e.clientX)
  }

  const stopDragging = () => setIsDragging(false)

  const nudge = (delta: number) => setSliderPos((prev) => clampPos(Math.round(prev) + delta))

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const steps: Record<string, number> = {
      ArrowLeft: -2,
      ArrowDown: -2,
      ArrowRight: 2,
      ArrowUp: 2,
      PageDown: -10,
      PageUp: 10,
    }

    if (steps[e.key] !== undefined) {
      e.preventDefault()
      nudge(steps[e.key])
      return
    }
    if (e.key === 'Home') {
      e.preventDefault()
      setSliderPos(MIN)
    } else if (e.key === 'End') {
      e.preventDefault()
      setSliderPos(MAX)
    }
  }

  const presets = [
    { label: 'Legacy', pos: 85 },
    { label: '50 / 50', pos: 50 },
    { label: 'Rebuilt', pos: 15 },
  ]

  const beforeRows = [
    ['Conversion', currentCase.beforeStats.cr],
    ['Speed (LCP)', currentCase.beforeStats.lcp],
    ['Search visibility', currentCase.beforeStats.serp],
    ['Engagement', currentCase.beforeStats.bounce],
  ]

  const afterRows = [
    ['Conversion', currentCase.afterStats.cr],
    ['Speed (LCP)', currentCase.afterStats.lcp],
    ['Search visibility', currentCase.afterStats.serp],
    ['Pipeline', currentCase.afterStats.pipelineLift],
  ]

  return (
    <SectionShell
      id="before-after"
      index="04"
      label="Teardown"
      tone="tint"
      title={
        <>
          Move the rule. Watch{' '}
          <span className="t-editorial">the difference compound.</span>
        </>
      }
      lede="Same product, same copy budget, two builds. Slide the handle — or focus it and use the arrow keys — to see how a template becomes a sub-second, high-converting asset."
      aside={
        <div
          role="group"
          aria-label="Choose a client teardown"
          className="flex flex-wrap gap-px border border-line bg-line"
        >
          {CASES.map((item, idx) => {
            const isActive = activeCaseIndex === idx
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveCaseIndex(idx)}
                className={`focus-ring flex items-baseline gap-2.5 px-4 py-3 font-display text-[0.6875rem] font-bold uppercase tracking-[0.14em] transition-colors duration-200 ease-editorial ${
                  isActive
                    ? 'bg-ink-900 text-paper'
                    : 'bg-paper text-ink-500 hover:text-ink-900'
                }`}
              >
                <span className={`t-num text-[0.625rem] ${isActive ? 'text-signal' : 'text-ink-400'}`}>
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span>{item.client}</span>
              </button>
            )
          })}
        </div>
      }
    >
      {/* ------------------------------------------------------------------
          Comparison frame — pointer drag + a real slider control
         ----------------------------------------------------------------- */}
      <div className="border border-line-strong bg-paper">
        <div
          ref={containerRef}
          id="before-after-frame"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={stopDragging}
          onPointerCancel={stopDragging}
          onPointerLeave={stopDragging}
          className="relative cursor-ew-resize touch-none select-none"
        >
          {/* BASE LAYER — the rebuilt page */}
          <div className="relative flex flex-col bg-paper p-4 sm:p-8">
            <div className="flex items-center justify-between gap-3 border-b border-line pb-3">
              <span className="flex min-w-0 items-center gap-2 sm:gap-3">
                <span aria-hidden className="flex shrink-0 items-center gap-1">
                  <span className="h-2 w-2 bg-signal-deep" />
                  <span className="h-2 w-2 bg-line-strong" />
                  <span className="h-2 w-2 bg-line-strong" />
                </span>
                <span className="t-num truncate text-[0.6875rem] text-ink-500">
                  https://{currentCase.id}.com
                </span>
              </span>
              <span className="flex shrink-0 items-center gap-1.5 border border-ink-900 px-2 py-1 text-[0.625rem] font-bold uppercase tracking-[0.14em] text-ink-900">
                <span aria-hidden className="h-1.5 w-1.5 bg-signal" />
                After
                <span className="t-num">· {currentCase.afterStats.cr}</span>
              </span>
            </div>

            <div className="grid flex-1 grid-cols-1 items-center gap-6 py-6 sm:grid-cols-12 sm:gap-8">
              <div className="sm:col-span-7">
                <div className="t-label flex items-center gap-2">
                  <span aria-hidden className="h-1.5 w-1.5 bg-signal-deep" />
                  {currentCase.industry}
                </div>
                <h3 className="t-display mt-3 text-xl leading-tight sm:text-2xl">
                  {currentCase.afterStats.headline}{' '}
                  <span className="mark-signal font-normal">{currentCase.afterStats.pillWord}</span>
                </h3>
                <p className="t-body mt-3 text-sm">{currentCase.afterStats.subtext}</p>
                <div className="mt-5 flex flex-wrap items-center gap-4">
                  <span className="border-b-2 border-signal-deep pb-1 font-display text-[0.6875rem] font-bold uppercase tracking-[0.14em] text-ink-900">
                    Start trial
                  </span>
                  <span className="font-display text-[0.6875rem] font-bold uppercase tracking-[0.14em] text-ink-500">
                    Live demo
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-px bg-line sm:col-span-5">
                <div className="bg-paper p-3.5">
                  <div className={cellLabel}>Conversion</div>
                  <div className="t-num mt-1 font-display text-2xl font-extrabold text-ink-900">
                    {currentCase.afterStats.cr}
                  </div>
                  <div className="mt-1 flex items-center gap-1.5 text-[0.6875rem] font-bold text-ink-700">
                    <TrendingUp aria-hidden className="h-3.5 w-3.5" />
                    <span className="t-num">{currentCase.afterStats.crLift}</span>
                  </div>
                </div>
                <div className="bg-paper p-3.5">
                  <div className={cellLabel}>Speed LCP</div>
                  <div className="t-num mt-1 font-display text-2xl font-extrabold text-ink-900">
                    {currentCase.afterStats.lcp}
                  </div>
                  <div className="mt-1 flex items-center gap-1.5 text-[0.6875rem] font-bold text-ink-700">
                    <Zap aria-hidden className="h-3.5 w-3.5" />
                    <span className="t-num">99/100 CWV</span>
                  </div>
                </div>
                <div className="col-span-2 flex items-center justify-between gap-3 bg-paper p-3.5">
                  <span>
                    <span className={cellLabel}>Search impact</span>
                    <span className="mt-1 block font-display text-xs font-bold text-ink-900">
                      {currentCase.afterStats.serp}
                    </span>
                  </span>
                  <span className="flex shrink-0 items-center gap-1.5 border border-line-strong px-2 py-1 text-[0.625rem] font-bold uppercase tracking-[0.14em] text-ink-500">
                    <span aria-hidden className="h-1.5 w-1.5 bg-signal" />
                    Verified
                  </span>
                </div>
              </div>
            </div>

            <div className="hidden gap-4 border-t border-line pt-3 sm:grid sm:grid-cols-3">
              {currentCase.afterStats.wins.map((win) => (
                <div key={win} className="flex items-start gap-2 text-[0.6875rem] leading-snug text-ink-700">
                  <span aria-hidden className="mt-1 h-1.5 w-1.5 shrink-0 bg-signal-deep" />
                  <span>{win}</span>
                </div>
              ))}
            </div>
          </div>

          {/* CLIPPED OVERLAY — the legacy page */}
          <div
            aria-hidden
            className="absolute inset-0 flex flex-col overflow-hidden bg-paper-3 p-4 sm:p-8"
            style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
          >
            <div className="flex items-center justify-between gap-3 border-b border-line pb-3">
              <span className="flex min-w-0 items-center gap-2 sm:gap-3">
                <span className="flex shrink-0 items-center gap-1">
                  <span className="h-2 w-2 border border-line-strong" />
                  <span className="h-2 w-2 border border-line-strong" />
                  <span className="h-2 w-2 border border-line-strong" />
                </span>
                <span className="t-num truncate text-[0.6875rem] text-ink-500">
                  http://old.{currentCase.id}.com
                </span>
              </span>
              <span className="flex shrink-0 items-center gap-1.5 border border-line-strong px-2 py-1 text-[0.625rem] font-bold uppercase tracking-[0.14em] text-ink-500">
                <span className="h-1.5 w-1.5 border border-ink-400" />
                Before
                <span className="t-num">· {currentCase.beforeStats.cr}</span>
              </span>
            </div>

            <div className="grid flex-1 grid-cols-1 items-center gap-6 py-6 opacity-90 sm:grid-cols-12 sm:gap-8">
              <div className="sm:col-span-7">
                <span className="border border-line-strong px-2 py-0.5 text-[0.625rem] font-semibold uppercase tracking-[0.14em] text-ink-500">
                  Template theme v1.0
                </span>
                <h4 className="mt-3 font-sans text-lg font-semibold leading-snug text-ink-500 sm:text-xl">
                  {currentCase.beforeStats.headline}
                </h4>
                <p className="mt-3 text-sm leading-relaxed text-ink-500">
                  {currentCase.beforeStats.subtext}
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-4">
                  <span className="border border-line-strong bg-paper px-3 py-1.5 text-[0.6875rem] font-medium text-ink-500">
                    Inquiry form
                  </span>
                  <span className="text-[0.6875rem] text-ink-500 underline">Brochure</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-px bg-line sm:col-span-5">
                <div className="bg-paper-3 p-3.5">
                  <div className={cellLabel}>Conversion</div>
                  <div className="t-num mt-1 font-sans text-2xl font-bold text-ink-700">
                    {currentCase.beforeStats.cr}
                  </div>
                  <div className="mt-1 text-[0.6875rem] text-ink-500">Funnel drop-off</div>
                </div>
                <div className="bg-paper-3 p-3.5">
                  <div className={cellLabel}>Speed LCP</div>
                  <div className="t-num mt-1 font-sans text-2xl font-bold text-ink-700">
                    {currentCase.beforeStats.lcp}
                  </div>
                  <div className="mt-1 flex items-center gap-1.5 text-[0.6875rem] text-ink-500">
                    <span className="h-1.5 w-1.5 border border-ink-400" />
                    Failed CWV
                  </div>
                </div>
                <div className="col-span-2 flex items-center justify-between gap-3 border border-line-strong bg-paper p-3.5">
                  <span>
                    <span className={cellLabel}>Visibility</span>
                    <span className="t-num mt-1 block font-sans text-xs font-semibold text-ink-700">
                      {currentCase.beforeStats.serp}
                    </span>
                  </span>
                  <span className="shrink-0 border border-line-strong px-2 py-1 text-[0.625rem] font-semibold uppercase tracking-[0.14em] text-ink-500">
                    Poor
                  </span>
                </div>
              </div>
            </div>

            <div className="hidden gap-4 border-t border-line pt-3 sm:grid sm:grid-cols-3">
              {currentCase.beforeStats.painPoints.map((pt) => (
                <div key={pt} className="flex items-start gap-2 text-[0.6875rem] leading-snug text-ink-500">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 border border-ink-400" />
                  <span>{pt}</span>
                </div>
              ))}
            </div>
          </div>

          {/* DIVIDER + operable handle */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-y-0 z-30 w-0.5 bg-signal-deep"
            style={{ left: `${sliderPos}%`, transform: 'translateX(-50%)' }}
          />
          <div
            role="slider"
            tabIndex={0}
            aria-label="Before and after comparison split"
            aria-controls="before-after-frame"
            aria-valuemin={MIN}
            aria-valuemax={MAX}
            aria-valuenow={legacyShare}
            aria-valuetext={`${legacyShare} percent legacy build, ${rebuiltShare} percent rebuilt`}
            onKeyDown={handleKeyDown}
            className="focus-ring absolute top-1/2 z-40 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize items-center justify-center border border-ink-900 bg-paper"
            style={{ left: `${sliderPos}%` }}
          >
            <Image
              src="/images/logo.png"
              alt=""
              width={20}
              height={20}
              className="pointer-events-none object-contain"
            />
          </div>
        </div>

        {/* CONTROLS — presets + the range input that carries the same value */}
        <div className="border-t border-line-strong px-4 py-4 sm:px-8">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div role="group" aria-label="Jump the comparison rule to a preset" className="flex flex-wrap items-center gap-2">
              {presets.map((preset) => {
                const isActive = Math.round(sliderPos) === preset.pos
                return (
                  <button
                    key={preset.label}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setSliderPos(preset.pos)}
                    className={`focus-ring border px-3 py-2 font-display text-[0.625rem] font-bold uppercase tracking-[0.14em] transition-colors duration-200 ease-editorial ${
                      isActive
                        ? 'border-ink-900 text-ink-900'
                        : 'border-line-strong text-ink-500 hover:border-ink-900 hover:text-ink-900'
                    }`}
                  >
                    {preset.label}
                  </button>
                )
              })}
              <span className="ml-1 hidden items-center gap-1.5 text-[0.625rem] font-bold uppercase tracking-[0.14em] text-ink-500 sm:inline-flex">
                <ArrowLeftRight aria-hidden className="h-3.5 w-3.5" />
                Drag, or focus the handle and use arrow keys
              </span>
            </div>

            <div className="flex w-full items-center gap-3 lg:w-80">
              <label htmlFor="before-after-range" className="t-label shrink-0">
                Rebuilt
              </label>
              <input
                id="before-after-range"
                type="range"
                min={MIN}
                max={MAX}
                step={1}
                value={Math.round(sliderPos)}
                onChange={(e) => setSliderPos(Number(e.target.value))}
                aria-label="Rebuilt to legacy comparison split"
                aria-valuetext={`${legacyShare} percent legacy build, ${rebuiltShare} percent rebuilt`}
                className="focus-ring h-2 w-full cursor-pointer accent-ink-900"
              />
              <span className="t-label shrink-0">Legacy</span>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-3 text-[0.625rem] font-bold uppercase tracking-[0.14em] text-ink-500">
            <span>Live split</span>
            <span className="t-num">
              Legacy {legacyShare}% · Rebuilt {rebuiltShare}%
            </span>
          </div>
        </div>
      </div>

      {/* Textual readout of both builds — the frame is decorative for AT */}
      <div className="mt-8 grid gap-px border border-line bg-line sm:grid-cols-2">
        <div className="bg-paper p-5 sm:p-7">
          <div className="t-label flex items-center gap-2">
            <span aria-hidden className="h-1.5 w-1.5 border border-ink-400" />
            Legacy — {currentCase.client}
          </div>
          <dl className="mt-4 divide-y divide-line">
            {beforeRows.map(([term, value]) => (
              <div key={term} className="flex items-baseline justify-between gap-4 py-2.5">
                <dt className="text-sm text-ink-500">{term}</dt>
                <dd className="t-num font-display text-sm font-bold text-ink-700">{value}</dd>
              </div>
            ))}
          </dl>
          <ul className="mt-4 space-y-2 border-t border-line pt-4">
            {currentCase.beforeStats.painPoints.map((pt) => (
              <li key={pt} className="flex items-start gap-2 text-sm leading-snug text-ink-500">
                <span aria-hidden className="mt-2 h-1 w-1 shrink-0 bg-ink-400" />
                <span>{pt}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-paper p-5 sm:p-7">
          <div className="t-label flex items-center gap-2">
            <span aria-hidden className="h-1.5 w-1.5 bg-signal-deep" />
            Rebuilt — {currentCase.client}
          </div>
          <dl className="mt-4 divide-y divide-line">
            {afterRows.map(([term, value]) => (
              <div key={term} className="flex items-baseline justify-between gap-4 py-2.5">
                <dt className="text-sm text-ink-500">{term}</dt>
                <dd className="t-num font-display text-sm font-bold text-ink-900">{value}</dd>
              </div>
            ))}
          </dl>
          <ul className="mt-4 space-y-2 border-t border-line pt-4">
            {currentCase.afterStats.wins.map((win) => (
              <li key={win} className="flex items-start gap-2 text-sm leading-snug text-ink-700">
                <span aria-hidden className="mt-2 h-1 w-1 shrink-0 bg-signal-deep" />
                <span>{win}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Aggregate proof ledger */}
      <div className="mt-8 grid gap-px border border-line bg-line lg:grid-cols-3">
        <div className="bg-paper p-6">
          <div className="t-label">Avg. conversion lift</div>
          <div className="t-num mt-3 font-display text-[2rem] font-extrabold leading-none text-ink-900">
            <AnimatedCounter target={308} prefix="+" suffix="%" className="t-num" suffixClassName="text-ink-500" />
          </div>
          <p className="t-body mt-3 text-sm">Verified across 40+ B2B &amp; SaaS rebuilds.</p>
        </div>

        <div className="bg-paper p-6">
          <div className="t-label">Sub-second LCP</div>
          <div className="t-num mt-3 font-display text-[2rem] font-extrabold leading-none text-ink-900">
            <AnimatedCounter target={0.6} decimals={1} suffix="s" className="t-num" suffixClassName="text-ink-500" />
          </div>
          <p className="t-body mt-3 text-sm">99/100 Core Web Vitals on every shipped template.</p>
        </div>

        <div className="flex flex-col items-start justify-between gap-5 bg-paper p-6 lg:col-span-1">
          <p className="t-body text-sm">
            Want your own page torn down? We return a side-by-side wireframe and search audit in
            48 hours.
          </p>
          <Link href="/contact" className="focus-ring btn btn-signal">
            <span>Request a teardown</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-line pt-5">
        <Link
          href="/case-studies"
          className="focus-ring group inline-flex items-center gap-2 font-display text-[0.6875rem] font-bold uppercase tracking-[0.14em] text-ink-900"
        >
          More rebuilds
          <span className="h-px w-6 bg-line-strong transition-all duration-300 ease-editorial group-hover:w-10 group-hover:bg-signal-deep" />
          <ArrowRight aria-hidden className="h-4 w-4 transition-transform duration-200 ease-editorial group-hover:translate-x-1" />
        </Link>
        <span className="text-[0.6875rem] text-ink-500">
          Figures logged in client analytics, not campaign decks.
        </span>
      </div>
    </SectionShell>
  )
}
