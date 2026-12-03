'use client'

import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { SectionShell } from '@/components/ui/SectionShell'

const PROCESS_STEPS = [
  {
    num: '01',
    timeline: 'Week 1 – 2',
    title: 'Audit & Discovery',
    description:
      'We benchmark your SEO, AI Visibility, conversion funnel and paid media against your strongest category competitors.',
    deliverable: '140-Point Technical SEO & Funnel Teardown + Quick-Win Fixes',
  },
  {
    num: '02',
    timeline: 'Week 3 – 4',
    title: 'Strategy & Roadmap',
    description:
      'A 90-day growth blueprint with owners, unit-economic forecasts and revenue KPIs agreed before launching a single ad.',
    deliverable: '90-Day Channel Roadmap, Schema Architecture & ROAS Targets',
  },
  {
    num: '03',
    timeline: 'Month 2 – 3',
    title: 'Execute as One Team',
    description:
      'SEO, CRO, content, GEO and paid acquisition specialists work the same account so wins compound across channels.',
    deliverable: 'Live Bento Pages, AI Citation Content & CAPI Paid Campaigns',
  },
  {
    num: '04',
    timeline: 'Ongoing Scale',
    title: 'Report & Compound',
    description:
      'Live Looker Studio dashboards, weekly sprint reviews and disciplined reallocation to what generates verified pipeline.',
    deliverable: 'Real-Time Revenue Attribution & Profitable Budget Scaling',
  },
]

export function AccountableProcess() {
  const [activeIndex, setActiveIndex] = useState(0)
  const activeStep = PROCESS_STEPS[activeIndex]

  return (
    <SectionShell
      id="process"
      index="06"
      label="Process"
      tone="tint"
      title={
        <>
          A simple, <span className="t-editorial">accountable</span> process
        </>
      }
      lede="Tailor-made execution for every brand. Hover, tab to or click any phase to inspect the exact deliverables and sprint timeline."
    >
      <div>
        {/* Progress rail: one hairline, one 2px signal mark that slides by quarter */}
        <div aria-hidden className="relative mb-8 hidden h-[2px] w-full bg-line lg:block">
          <span
            className="absolute inset-y-0 left-0 w-1/4 bg-signal-deep transition-transform duration-500 ease-editorial"
            style={{ transform: `translateX(${activeIndex * 100}%)` }}
          />
        </div>

        <ol className="border-t border-line">
          {PROCESS_STEPS.map((step, idx) => {
            const isActive = idx === activeIndex

            return (
              <li key={step.num} className="border-b border-line">
                <button
                  type="button"
                  aria-current={isActive ? 'step' : undefined}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onFocus={() => setActiveIndex(idx)}
                  onClick={() => setActiveIndex(idx)}
                  className={`focus-ring group relative block w-full py-6 pl-5 pr-1 text-left transition-colors duration-300 ease-editorial sm:pl-7 ${
                    isActive ? 'bg-paper-2' : 'hover:bg-paper-2'
                  }`}
                >
                  <span
                    aria-hidden
                    className={`absolute left-0 top-0 h-full w-[2px] origin-top bg-signal transition-transform duration-300 ease-editorial ${
                      isActive
                        ? 'scale-y-100'
                        : 'scale-y-0 group-hover:scale-y-100 group-focus-visible:scale-y-100'
                    }`}
                  />

                  <span className="grid grid-cols-1 gap-x-6 gap-y-3 md:grid-cols-12 md:items-baseline">
                    <span className="flex items-baseline gap-3 md:col-span-3">
                      <span
                        className={`t-index t-num text-[1.5rem] transition-colors duration-300 ease-editorial sm:text-[2rem] ${
                          isActive ? 'text-ink-900' : 'text-ink-400'
                        }`}
                      >
                        {step.num}
                      </span>
                      <span className="t-label pt-1">{step.timeline}</span>
                    </span>

                    <span className="font-display text-base font-bold leading-snug text-ink-900 md:col-span-4 md:text-lg">
                      {step.title}
                    </span>

                    {/* Description is visible at rest for every phase. */}
                    <span className="text-sm leading-relaxed text-ink-500 md:col-span-5">
                      {step.description}
                    </span>
                  </span>
                </button>
              </li>
            )
          })}
        </ol>

        {/* Active phase readout — a marked rule, not a dark card */}
        <div
          aria-live="polite"
          className="mt-10 flex flex-col items-start gap-6 border-l-2 border-signal bg-paper-2 px-5 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-7"
        >
          <div>
            <p className="t-label">
              Phase <span className="t-num">{activeStep.num}</span> deliverable ·{' '}
              {activeStep.timeline}
            </p>
            <p className="mt-2 font-display text-base font-bold leading-snug text-ink-900 sm:text-lg">
              {activeStep.deliverable}
            </p>
          </div>

          <Link href="/contact" className="btn btn-signal focus-ring shrink-0">
            <span>Book Sprint 01</span>
            <ArrowRight aria-hidden className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </SectionShell>
  )
}
