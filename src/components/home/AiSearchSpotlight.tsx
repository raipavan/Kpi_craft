'use client'

import { useState } from 'react'
import { Search } from 'lucide-react'
import { SectionShell, ArrowLink } from '@/components/ui/SectionShell'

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

/** The claim side: three disciplines, unchanged copy, hairline rows. */
const CITRATION_PILLARS = [
  {
    title: 'Entity & answer-first content',
    body: 'Pages built to be retrieved, understood and quoted by LLMs.',
  },
  {
    title: 'Schema & citation strategy',
    body: 'Organization, Service, FAQ and Speakable markup that machines trust.',
  },
  {
    title: 'AI visibility tracking',
    body: 'Monthly Brand Radar reports across AI Overviews, ChatGPT, Perplexity and Gemini.',
  },
]

export function AiSearchSpotlight() {
  const [activeTabId, setActiveTabId] = useState<string>('seo')
  const activeSim =
    PROMPT_SIMULATIONS.find((p) => p.id === activeTabId) ||
    PROMPT_SIMULATIONS[0]

  const citationRows: [string, string][] = [
    ['Google AI Overview', activeSim.googleAiCount],
    ['ChatGPT Search', activeSim.chatgptStatus],
    ['Perplexity AI', activeSim.perplexityCount],
    ['Google Gemini', activeSim.geminiCount],
  ]

  return (
    <SectionShell
      id="ai-search"
      index="05"
      label="AI Search"
      tone="paper"
      title={
        <>
          When buyers ask ChatGPT or Google AI,{' '}
          <span className="t-editorial">be the answer</span>, not a footnote.
        </>
      }
      lede="Google AI Overviews already reach billions of searches a month, and assistants like ChatGPT, Gemini and Perplexity cite only a handful of sources per answer. We structure your site, entities, schema and content so your brand is one of them."
    >
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-0">
        {/* LEFT — the claim */}
        <div className="lg:col-span-6 lg:pr-12">
          <p className="t-label flex items-center gap-2.5">
            <span aria-hidden className="h-1.5 w-1.5 shrink-0 bg-signal" />
            How the answer gets written
          </p>

          <ul className="mt-6 divide-y divide-line border-y border-line">
            {CITRATION_PILLARS.map((pillar) => (
              <li key={pillar.title} className="flex items-start gap-4 py-5">
                <span aria-hidden className="mt-[8px] h-1.5 w-1.5 shrink-0 bg-signal" />
                <span>
                  <span className="block font-display text-sm font-bold text-ink-900">
                    {pillar.title}
                  </span>
                  <span className="mt-1.5 block text-sm leading-relaxed text-ink-500">
                    {pillar.body}
                  </span>
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-8">
            <ArrowLink href="/services/seo">Explore SEO &amp; GEO work</ArrowLink>
          </div>
        </div>

        {/* RIGHT — the evidence, separated by a single hairline */}
        <div className="bg-paper p-6 sm:p-8 lg:col-span-6 lg:border-l lg:border-line lg:bg-transparent lg:p-0 lg:pl-12">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line-strong pb-3">
            <span className="t-label flex items-center gap-2.5">
              <span aria-hidden className="h-1.5 w-1.5 shrink-0 bg-signal" />
              Interactive AI citation simulator
            </span>
            <span className="font-display text-[0.625rem] font-bold uppercase tracking-[0.14em] text-ink-400">
              Sample data
            </span>
          </div>

          {/* Prompt tabs — real buttons, keyboard reachable, state announced */}
          <div className="flex flex-wrap gap-x-6">
            {PROMPT_SIMULATIONS.map((sim) => {
              const isSelected = sim.id === activeTabId
              return (
                <button
                  key={sim.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setActiveTabId(sim.id)}
                  className={`focus-ring -mb-px border-b-2 py-3.5 font-display text-[0.6875rem] font-bold uppercase tracking-[0.14em] transition-colors duration-300 ease-editorial ${
                    isSelected
                      ? 'border-signal-deep text-ink-900'
                      : 'border-transparent text-ink-500 hover:border-line-strong hover:text-ink-900'
                  }`}
                >
                  {sim.label}
                </button>
              )
            })}
          </div>

          <div key={activeSim.id} className="animate-fade-up space-y-5 pt-6">
            {/* The question a buyer actually asks */}
            <div className="flex items-start gap-3 border border-line-strong bg-paper px-4 py-3.5">
              <Search aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-ink-500" />
              <p className="font-display text-sm font-bold leading-snug text-ink-900">
                &ldquo;{activeSim.query}&rdquo;
              </p>
            </div>

            {/* The citation we engineer */}
            <div className="border border-line bg-paper p-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-line pb-3">
                <span className="t-label">{activeSim.platform}</span>
                <span className="inline-flex items-center gap-2 font-display text-[0.625rem] font-bold uppercase tracking-[0.14em] text-ink-900">
                  <span aria-hidden className="h-1.5 w-1.5 shrink-0 bg-signal" />
                  Cited source #1
                </span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-ink-500">
                {activeSim.answerExcerpt}
              </p>

              {/* Answer-share bar: transform-only sweep */}
              <div className="pt-5">
                <div className="flex items-baseline justify-between gap-3">
                  <span className="t-label">Answer share visibility</span>
                  <span className="t-num font-display text-sm font-extrabold text-ink-900">
                    {activeSim.googleAiPct}%
                  </span>
                </div>
                <div
                  role="progressbar"
                  aria-label="Answer share visibility"
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={activeSim.googleAiPct}
                  className="mt-2.5 h-[3px] w-full overflow-hidden bg-line-strong"
                >
                  <span
                    className="block h-full w-full origin-left bg-signal-deep transition-transform duration-500 ease-editorial"
                    style={{ transform: `scaleX(${activeSim.googleAiPct / 100})` }}
                  />
                </div>
              </div>
            </div>

            {/* Per-engine footprint */}
            <dl className="divide-y divide-line border-y border-line">
              {citationRows.map(([term, value]) => (
                <div key={term} className="flex items-baseline justify-between gap-4 py-3.5">
                  <dt className="t-label shrink-0">{term}</dt>
                  <dd className="t-num text-right font-display text-sm font-bold text-ink-900">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </SectionShell>
  )
}
