'use client'

import { useState } from 'react'
import { CheckCircle2, ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { ScrollReveal } from '@/components/ui/ScrollReveal'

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
    <section className="relative w-full py-20 sm:py-28 bg-[#FFFFFF] text-[#334155] border-b border-slate-200/80 overflow-hidden">
      <div className="w-[95%] max-w-6xl mx-auto space-y-12">
        {/* Header */}
        <ScrollReveal>
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-[0.22em] text-[#334155]">
              <span className="w-5 h-[2px] bg-[#FEDA15]" />
              <span>HOW WE WORK</span>
            </div>

            <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#334155]">
              A simple,{' '}
              <span className="text-[#334155] underline decoration-[#FEDA15] decoration-4 underline-offset-8">
                accountable process
              </span>
            </h2>

            <p className="text-sm sm:text-base text-[#374151] max-w-xl mx-auto leading-relaxed">
              Tailor-made execution for every brand. Click or hover any phase to
              inspect the exact deliverables and sprint timeline.
            </p>
          </div>
        </ScrollReveal>

        {/* Interactive Connected Timeline Rail + Cards */}
        <div className="relative">
          {/* Desktop Animated Horizontal Connecting Rail */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-8 left-[12%] right-[12%] h-[2px] bg-slate-200 overflow-hidden rounded-full"
          >
            <div className="h-full w-1/4 bg-gradient-to-r from-transparent via-[#FEDA15] to-transparent animate-beam" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 relative z-10">
            {PROCESS_STEPS.map((step, idx) => {
              const isActive = idx === activeIndex
              return (
                <ScrollReveal key={step.num} delayMs={idx * 90}>
                  <button
                    type="button"
                    onMouseEnter={() => setActiveIndex(idx)}
                    onClick={() => setActiveIndex(idx)}
                    className={`w-full text-left rounded-3xl p-6 sm:p-7 border transition-all duration-300 flex flex-col justify-between min-h-[250px] cursor-pointer ${
                      isActive
                        ? 'bg-white border-[#FEDA15] shadow-2xl shadow-[#FEDA15]/15 -translate-y-1.5'
                        : 'bg-[#F3F4F6] border-slate-200/90 hover:bg-white hover:border-slate-300'
                    }`}
                  >
                    <div className="space-y-4">
                      {/* Phase Node Header */}
                      <div className="flex items-center justify-between">
                        <span
                          className={`w-11 h-11 rounded-2xl flex items-center justify-center font-display font-black text-base transition-colors ${
                            isActive
                              ? 'bg-[#FEDA15] text-[#334155] shadow-md'
                              : 'bg-white text-[#334155] border border-slate-200'
                          }`}
                        >
                          {step.num}
                        </span>
                        <span className="px-2.5 py-1 rounded-full bg-white border border-slate-200 text-[10px] font-mono font-bold text-[#374151]">
                          {step.timeline}
                        </span>
                      </div>

                      <h3 className="font-display font-bold text-lg text-[#334155]">
                        {step.title}
                      </h3>

                      <p className="text-xs sm:text-sm text-[#374151] leading-relaxed">
                        {step.description}
                      </p>
                    </div>

                    <div className="pt-4 mt-4 border-t border-slate-200/80 flex items-center justify-between text-[11px] font-mono">
                      <span
                        className={
                          isActive
                            ? 'text-[#334155] font-bold'
                            : 'text-slate-400'
                        }
                      >
                        Phase {step.num}
                      </span>
                      <ArrowRight
                        className={`w-3.5 h-3.5 transition-transform ${
                          isActive
                            ? 'text-[#FFB800] translate-x-0.5'
                            : 'text-slate-400'
                        }`}
                      />
                    </div>
                  </button>
                </ScrollReveal>
              )
            })}
          </div>
        </div>

        {/* Live Active Phase Deliverable Readout Bar */}
        <div
          key={activeStep.num}
          className="rounded-2xl bg-[#334155] text-white p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xl animate-fade-up"
        >
          <div className="flex items-start sm:items-center gap-3.5">
            <div className="w-9 h-9 rounded-full bg-[#FEDA15] text-[#334155] flex items-center justify-center shrink-0">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <div>
              <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#FEDA15]">
                Phase {activeStep.num} Deliverable • {activeStep.timeline}
              </div>
              <div className="font-display font-bold text-sm sm:text-base text-white mt-0.5">
                {activeStep.deliverable}
              </div>
            </div>
          </div>

          <Link
            href="/contact"
            className="btn-sheen inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#FEDA15] hover:bg-[#FFB800] text-[#334155] font-display font-extrabold text-xs whitespace-nowrap transition-colors shrink-0"
          >
            <span>Book Sprint 01</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </section>
  )
}
