'use client'

import Image from 'next/image'
import { Sparkles, CheckCircle2, TrendingUp, Search } from 'lucide-react'

export function AiSearchSpotlight() {
  return (
    <section className="relative w-full py-20 sm:py-28 bg-[#334155] text-white border-t border-b border-white/10 overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 rounded-full bg-[#FEDA15]/5 blur-3xl pointer-events-none" />

      <div className="relative w-[95%] max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        
        {/* Left Column (7 Cols): Narrative & Checklist */}
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.22em] text-[#FEDA15]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>AI Visibility &amp; Generative Engine Optimization</span>
          </div>

          <h2 className="font-display text-3xl sm:text-5xl font-black text-white leading-tight">
            When buyers ask ChatGPT or Google AI,{' '}
            <span className="text-[#FEDA15]">be the answer,</span> not a footnote.
          </h2>

          <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-normal">
            Google AI Overviews already reach billions of searches a month, and assistants like ChatGPT, Gemini and Perplexity cite only a handful of sources per answer. We structure your site, entities, schema and content so your brand is one of them, while protecting the organic rankings you already have.
          </p>

          <div className="space-y-3.5 pt-2">
            <div className="flex items-start gap-3">
              <div className="w-5 h-5 rounded-full bg-[#FEDA15]/20 text-[#FEDA15] flex items-center justify-center shrink-0 mt-0.5">
                <CheckCircle2 className="w-3.5 h-3.5" />
              </div>
              <div className="text-xs sm:text-sm text-slate-200">
                <strong className="text-white">Entity &amp; answer-first content:</strong> Pages built to be retrieved, understood and quoted by LLMs.
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-5 h-5 rounded-full bg-[#FEDA15]/20 text-[#FEDA15] flex items-center justify-center shrink-0 mt-0.5">
                <CheckCircle2 className="w-3.5 h-3.5" />
              </div>
              <div className="text-xs sm:text-sm text-slate-200">
                <strong className="text-white">Schema &amp; citation strategy:</strong> Organization, Service, FAQ and Speakable markup that machines trust.
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-5 h-5 rounded-full bg-[#FEDA15]/20 text-[#FEDA15] flex items-center justify-center shrink-0 mt-0.5">
                <CheckCircle2 className="w-3.5 h-3.5" />
              </div>
              <div className="text-xs sm:text-sm text-slate-200">
                <strong className="text-white">AI visibility tracking:</strong> Monthly Brand Radar reports across AI Overviews, ChatGPT, Perplexity, Gemini and Copilot.
              </div>
            </div>
          </div>
        </div>

        {/* Right Column (5 Cols): AI Citations Dashboard Graphic */}
        <div className="lg:col-span-5">
          <div className="relative rounded-2xl bg-white/[0.04] border border-white/15 p-6 sm:p-7 shadow-2xl backdrop-blur-xl space-y-6">
            
            {/* Window Header */}
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
              </div>
              <span className="text-[11px] font-mono text-slate-400">Overview: kpicraft.agency/citations</span>
            </div>

            {/* AI Citation Platform Stats */}
            <div className="space-y-4">
              <div className="text-xs font-mono uppercase tracking-wider text-[#FEDA15]">
                // AI Citations Telemetry
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/10 space-y-1">
                  <span className="text-[10px] font-mono text-slate-400">Google AI Overview</span>
                  <div className="text-xl font-display font-black text-[#FEDA15] flex items-center gap-1.5">
                    <span>1,040+</span>
                    <span className="text-[10px] font-mono text-emerald-400">+395%</span>
                  </div>
                  <span className="text-[10px] text-slate-500 block">across 114 pages</span>
                </div>

                <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/10 space-y-1">
                  <span className="text-[10px] font-mono text-slate-400">ChatGPT Search</span>
                  <div className="text-xl font-display font-black text-white flex items-center gap-1.5">
                    <span>#1 Cited</span>
                  </div>
                  <span className="text-[10px] text-slate-500 block">Top source authority</span>
                </div>

                <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/10 space-y-1">
                  <span className="text-[10px] font-mono text-slate-400">Perplexity AI</span>
                  <div className="text-xl font-display font-black text-white">
                    42 Cites
                  </div>
                  <span className="text-[10px] text-slate-500 block">across 18 core prompts</span>
                </div>

                <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/10 space-y-1">
                  <span className="text-[10px] font-mono text-slate-400">Google Gemini</span>
                  <div className="text-xl font-display font-black text-white">
                    28 Cites
                  </div>
                  <span className="text-[10px] text-slate-500 block">Knowledge graph index</span>
                </div>
              </div>
            </div>

            {/* Caption Badge */}
            <div className="pt-3 border-t border-white/10 text-[11px] font-mono text-slate-400 flex items-center justify-between">
              <span>Verified Brand Radar Data</span>
              <span className="text-[#FEDA15]">LIVE ACCREDITATION</span>
            </div>

          </div>
        </div>

      </div>
    </section>
  )
}
