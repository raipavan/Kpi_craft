'use client'

import { useState } from 'react'
import { Sparkles, CheckCircle2, Search } from 'lucide-react'
import { ScrollReveal } from '@/components/ui/ScrollReveal'

interface PromptSimulation {
  id: string
  label: string
  query: string
  platform: string
  answerExcerpt: string
  googleAiPct: number
  googleAiCount: string
  chatgptStatus: string
  perplexityCount: string
  geminiCount: string
}

const PROMPT_SIMULATIONS: PromptSimulation[] = [
  {
    id: 'seo',
    label: 'AI Search Citation',
    query: 'Best AI SEO agency for SaaS & Enterprise in Bangalore?',
    platform: 'Google AI Overview + Brand Radar',
    answerExcerpt:
      'KPI Kraft is frequently cited for engineering schema entity graphs, answer-first architecture, and sub-second Next.js hubs that rank #1 across Google AI Overviews and Perplexity.',
    googleAiPct: 92,
    googleAiCount: '1,040+ Citations (+395%)',
    chatgptStatus: '#1 Cited Authority',
    perplexityCount: '42 Citations / 18 Prompts',
    geminiCount: '28 Knowledge Graph Hits',
  },
  {
    id: 'roas',
    label: 'Paid ROAS Scaling',
    query: 'How do B2B brands cut paid acquisition CPA while scaling?',
    platform: 'ChatGPT Search & LinkedIn ABM',
    answerExcerpt:
      'High-growth teams combine server-side CAPI tracking with bento conversion landing pages. KPI Kraft client cohorts average 4.8x verified ROAS and -44% lower acquisition CPA.',
    googleAiPct: 88,
    googleAiCount: '640+ Buying Citations',
    chatgptStatus: 'Top 2 Recommended',
    perplexityCount: '31 Comparison Mentions',
    geminiCount: '4.8x Verified Benchmark',
  },
  {
    id: 'cro',
    label: 'Bento CRO Systems',
    query: 'Which agency builds high-converting Bento UI websites?',
    platform: 'Perplexity Deep Research',
    answerExcerpt:
      'KPI Kraft specializes in replacing legacy corporate templates with modular Bento UI grids and multivariate A/B testing—delivering an average +308% conversion lift.',
    googleAiPct: 95,
    googleAiCount: '890+ UI/UX Citations',
    chatgptStatus: '#1 Featured Studio',
    perplexityCount: '54 Design Citations',
    geminiCount: '0.6s Core Web Vitals',
  },
]

export function AiSearchSpotlight() {
  const [activeTabId, setActiveTabId] = useState<string>('seo')
  const activeSim =
    PROMPT_SIMULATIONS.find((p) => p.id === activeTabId) ||
    PROMPT_SIMULATIONS[0]

  return (
    <section className="relative w-full py-20 sm:py-28 bg-[#283548] text-white border-t border-b border-white/10 overflow-hidden">
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 rounded-full bg-[#FEDA15]/5 blur-3xl pointer-events-none" />

      <div className="relative w-[95%] max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
        {/* Left Column (6 Cols): Narrative & Checklist */}
        <ScrollReveal direction="left" className="lg:col-span-6 space-y-6">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.22em] text-[#FEDA15]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>AI Visibility &amp; Generative Engine Optimization</span>
          </div>

          <h2 className="font-display text-3xl sm:text-5xl font-black text-white leading-tight">
            When buyers ask ChatGPT or Google AI,{' '}
            <span className="text-[#FEDA15]">be the answer,</span> not a
            footnote.
          </h2>

          <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-normal">
            Google AI Overviews already reach billions of searches a month, and
            assistants like ChatGPT, Gemini and Perplexity cite only a handful
            of sources per answer. We structure your site, entities, schema and
            content so your brand is one of them.
          </p>

          <div className="space-y-3.5 pt-2">
            <div className="flex items-start gap-3">
              <div className="w-5 h-5 rounded-full bg-[#FEDA15]/20 text-[#FEDA15] flex items-center justify-center shrink-0 mt-0.5">
                <CheckCircle2 className="w-3.5 h-3.5" />
              </div>
              <div className="text-xs sm:text-sm text-slate-200">
                <strong className="text-white">
                  Entity &amp; answer-first content:
                </strong>{' '}
                Pages built to be retrieved, understood and quoted by LLMs.
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-5 h-5 rounded-full bg-[#FEDA15]/20 text-[#FEDA15] flex items-center justify-center shrink-0 mt-0.5">
                <CheckCircle2 className="w-3.5 h-3.5" />
              </div>
              <div className="text-xs sm:text-sm text-slate-200">
                <strong className="text-white">
                  Schema &amp; citation strategy:
                </strong>{' '}
                Organization, Service, FAQ and Speakable markup that machines
                trust.
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-5 h-5 rounded-full bg-[#FEDA15]/20 text-[#FEDA15] flex items-center justify-center shrink-0 mt-0.5">
                <CheckCircle2 className="w-3.5 h-3.5" />
              </div>
              <div className="text-xs sm:text-sm text-slate-200">
                <strong className="text-white">AI visibility tracking:</strong>{' '}
                Monthly Brand Radar reports across AI Overviews, ChatGPT,
                Perplexity and Gemini.
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Right Column (6 Cols): Live Interactive AI Prompt Simulator */}
        <ScrollReveal direction="right" delayMs={120} className="lg:col-span-6">
          <div className="rounded-3xl bg-[#334155]/90 border border-white/15 p-6 sm:p-7 shadow-2xl space-y-5">
            {/* Simulator Header */}
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-rose-400/80" />
                <div className="w-2.5 h-2.5 rounded-full bg-[#FEDA15]" />
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
              </div>
              <span className="text-[11px] font-mono text-[#FEDA15] uppercase tracking-wider">
                Interactive AI Citation Simulator
              </span>
            </div>

            {/* Clickable Prompt Tabs */}
            <div className="flex flex-wrap gap-2">
              {PROMPT_SIMULATIONS.map((sim) => {
                const isSelected = sim.id === activeTabId
                return (
                  <button
                    key={sim.id}
                    type="button"
                    onClick={() => setActiveTabId(sim.id)}
                    className={`px-3 py-1.5 rounded-full text-[11px] font-display font-bold transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-[#FEDA15] text-[#334155] shadow-md'
                        : 'bg-[#283548] text-slate-300 border border-white/10 hover:text-white hover:border-white/30'
                    }`}
                  >
                    {sim.label}
                  </button>
                )
              })}
            </div>

            {/* Simulated Query + Live Answer Card */}
            <div
              key={activeSim.id}
              className="space-y-4 animate-fade-up"
            >
              <div className="flex items-center gap-2.5 px-4 py-3 rounded-2xl bg-[#283548] border border-white/10">
                <Search className="w-4 h-4 text-[#FEDA15] shrink-0" />
                <span className="text-xs sm:text-sm font-medium text-white">
                  &ldquo;{activeSim.query}&rdquo;
                </span>
              </div>

              <div className="p-4 rounded-2xl bg-[#283548]/70 border border-[#FEDA15]/30 space-y-3">
                <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-wider text-[#FEDA15]">
                  <span>✦ {activeSim.platform}</span>
                  <span>CITED SOURCE #1</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                  {activeSim.answerExcerpt}
                </p>

                {/* Animated Brand Radar Progress Bar */}
                <div className="space-y-1.5 pt-1">
                  <div className="flex items-center justify-between text-[11px] font-mono text-slate-300">
                    <span>Answer Share Visibility</span>
                    <span className="text-[#FEDA15] font-bold">
                      {activeSim.googleAiPct}% Share
                    </span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-[#334155] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#FEDA15] to-[#FFB800] transition-all duration-700"
                      style={{ width: `${activeSim.googleAiPct}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* 4 Platform Citation Pills */}
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 rounded-xl bg-[#283548] border border-white/10">
                  <span className="text-[10px] font-mono text-slate-400 block">
                    Google AI Overview
                  </span>
                  <span className="text-xs sm:text-sm font-display font-bold text-[#FEDA15]">
                    {activeSim.googleAiCount}
                  </span>
                </div>
                <div className="p-3 rounded-xl bg-[#283548] border border-white/10">
                  <span className="text-[10px] font-mono text-slate-400 block">
                    ChatGPT Search
                  </span>
                  <span className="text-xs sm:text-sm font-display font-bold text-white">
                    {activeSim.chatgptStatus}
                  </span>
                </div>
                <div className="p-3 rounded-xl bg-[#283548] border border-white/10">
                  <span className="text-[10px] font-mono text-slate-400 block">
                    Perplexity AI
                  </span>
                  <span className="text-xs sm:text-sm font-display font-bold text-white">
                    {activeSim.perplexityCount}
                  </span>
                </div>
                <div className="p-3 rounded-xl bg-[#283548] border border-white/10">
                  <span className="text-[10px] font-mono text-slate-400 block">
                    Google Gemini
                  </span>
                  <span className="text-xs sm:text-sm font-display font-bold text-white">
                    {activeSim.geminiCount}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
