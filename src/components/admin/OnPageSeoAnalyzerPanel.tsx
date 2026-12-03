'use client'

import { useState, useEffect } from 'react'
import { analyzeOnPageSeo, SeoAnalysisResult } from '@/lib/seo/analyzer'
import { CheckCircle2, AlertTriangle, XCircle, Search, Sparkles, Globe, Share2 } from 'lucide-react'

interface SeoAnalyzerPanelProps {
  content: string
  focusKeyword: string
  seoTitle: string
  seoDescription: string
  slug: string
  onScoreChange?: (score: number) => void
}

export function OnPageSeoAnalyzerPanel({
  content,
  focusKeyword,
  seoTitle,
  seoDescription,
  slug,
  onScoreChange,
}: SeoAnalyzerPanelProps) {
  const [result, setResult] = useState<SeoAnalysisResult | null>(null)
  const [keywordData, setKeywordData] = useState<any>(null)
  const [loadingKw, setLoadingKw] = useState(false)
  const [tab, setTab] = useState<'checklist' | 'serp' | 'social'>('checklist')

  useEffect(() => {
    const res = analyzeOnPageSeo({
      content,
      focusKeyword,
      seoTitle,
      seoDescription,
      slug,
    })
    setResult(res)
    if (onScoreChange) onScoreChange(res.score)
  }, [content, focusKeyword, seoTitle, seoDescription, slug, onScoreChange])

  const fetchKeywordIntelligence = async () => {
    if (!focusKeyword) return
    setLoadingKw(true)
    try {
      const res = await fetch(`/api/seo/keyword-research?keyword=${encodeURIComponent(focusKeyword)}`)
      const data = await res.json()
      setKeywordData(data)
    } finally {
      setLoadingKw(false)
    }
  }

  if (!result) return null

  return (
    <div className="rounded-3xl bg-slate-900/90 border border-white/10 p-6 space-y-6">
      
      {/* Top Score Ring & Grade */}
      <div className="flex items-center justify-between pb-4 border-b border-slate-800">
        <div>
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
            On-Page SEO Score
          </div>
          <div className="flex items-baseline gap-2 mt-1">
            <span
              className="text-4xl font-black tracking-tight"
              style={{ color: result.color }}
            >
              {result.score}
            </span>
            <span className="text-xs text-slate-500 font-semibold">/ 100</span>
            <span
              className="px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider ml-1"
              style={{
                backgroundColor: `${result.color}20`,
                color: result.color,
                border: `1px solid ${result.color}40`,
              }}
            >
              {result.grade}
            </span>
          </div>
        </div>

        {/* Quick Keyword Lookup Trigger (Semrush plugin connector) */}
        {focusKeyword && (
          <button
            type="button"
            onClick={fetchKeywordIntelligence}
            disabled={loadingKw}
            className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-[11px] font-semibold text-lime-400 border border-lime-500/20 flex items-center gap-1.5 cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>{loadingKw ? 'Fetching...' : 'Semrush KD%'}</span>
          </button>
        )}
      </div>

      {/* Keyword Intel Summary (when fetched) */}
      {keywordData && (
        <div className="p-3.5 rounded-2xl bg-slate-950 border border-lime-500/30 grid grid-cols-3 gap-2 text-center text-xs">
          <div>
            <div className="text-[10px] text-slate-400">Search Volume</div>
            <div className="text-sm font-bold text-white">{keywordData.volume.toLocaleString()}</div>
          </div>
          <div>
            <div className="text-[10px] text-slate-400">Keyword Difficulty</div>
            <div className="text-sm font-bold text-amber-400">{keywordData.kd}%</div>
          </div>
          <div>
            <div className="text-[10px] text-slate-400">Est. CPC</div>
            <div className="text-sm font-bold text-lime-400">{keywordData.cpc}</div>
          </div>
        </div>
      )}

      {/* Tabs */}
      <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-xl border border-white/5 text-xs">
        <button
          type="button"
          onClick={() => setTab('checklist')}
          className={`flex-1 py-1.5 rounded-lg font-semibold transition-colors cursor-pointer ${
            tab === 'checklist' ? 'bg-slate-800 text-white shadow' : 'text-slate-400 hover:text-white'
          }`}
        >
          Checklist ({result.checks.length})
        </button>
        <button
          type="button"
          onClick={() => setTab('serp')}
          className={`flex-1 py-1.5 rounded-lg font-semibold transition-colors cursor-pointer flex items-center justify-center gap-1 ${
            tab === 'serp' ? 'bg-slate-800 text-white shadow' : 'text-slate-400 hover:text-white'
          }`}
        >
          <Globe className="w-3.5 h-3.5" /> Google SERP
        </button>
        <button
          type="button"
          onClick={() => setTab('social')}
          className={`flex-1 py-1.5 rounded-lg font-semibold transition-colors cursor-pointer flex items-center justify-center gap-1 ${
            tab === 'social' ? 'bg-slate-800 text-white shadow' : 'text-slate-400 hover:text-white'
          }`}
        >
          <Share2 className="w-3.5 h-3.5" /> Social Card
        </button>
      </div>

      {/* Tab 1: Checklist */}
      {tab === 'checklist' && (
        <div className="space-y-3 max-h-96 overflow-y-auto pr-1">
          {result.checks.map((c) => (
            <div
              key={c.id}
              className="p-3 rounded-xl bg-slate-950/70 border border-white/5 space-y-1"
            >
              <div className="flex items-center justify-between text-xs font-semibold">
                <span className="text-white flex items-center gap-1.5">
                  {c.status === 'pass' && <CheckCircle2 className="w-3.5 h-3.5 text-lime-400 shrink-0" />}
                  {c.status === 'warn' && <AlertTriangle className="w-3.5 h-3.5 text-amber-400 shrink-0" />}
                  {c.status === 'fail' && <XCircle className="w-3.5 h-3.5 text-rose-400 shrink-0" />}
                  {c.label}
                </span>
                <span
                  className={`text-[10px] font-mono uppercase ${
                    c.status === 'pass'
                      ? 'text-lime-400'
                      : c.status === 'warn'
                      ? 'text-amber-400'
                      : 'text-rose-400'
                  }`}
                >
                  {c.status}
                </span>
              </div>
              <p className="text-[11px] text-slate-400 leading-normal pl-5">
                {c.message}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* Tab 2: Google SERP Preview */}
      {tab === 'serp' && (
        <div className="p-4 rounded-2xl bg-white text-slate-900 space-y-1 text-left shadow-lg">
          <div className="text-xs text-slate-500 font-mono flex items-center gap-1">
            <span>https://kpicraft.agency</span>
            <span>›</span>
            <span>blog</span>
            <span>›</span>
            <span className="text-slate-800 font-bold">{slug || 'post-slug'}</span>
          </div>
          <div className="text-base font-semibold text-[#1a0dab] hover:underline cursor-pointer line-clamp-1">
            {seoTitle || 'SEO Title Placeholder | KPI Craft'}
          </div>
          <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
            {seoDescription || 'Add a compelling meta description containing your target focus keyword to preview how this listing appears on Google SERP results.'}
          </p>
        </div>
      )}

      {/* Tab 3: Social Card Preview */}
      {tab === 'social' && (
        <div className="rounded-2xl border border-slate-700 overflow-hidden bg-slate-950 text-left">
          <div className="h-32 bg-gradient-to-r from-slate-800 to-slate-900 flex items-center justify-center text-xs text-slate-400 font-medium">
            1200 x 630 OpenGraph Image
          </div>
          <div className="p-4 space-y-1">
            <div className="text-[10px] font-mono text-slate-500 uppercase">kpicraft.agency</div>
            <div className="text-xs font-bold text-white line-clamp-1">
              {seoTitle || 'SEO Title | KPI Craft'}
            </div>
            <div className="text-[11px] text-slate-400 line-clamp-2">
              {seoDescription || 'Meta description preview for Twitter and LinkedIn social sharing cards.'}
            </div>
          </div>
        </div>
      )}

      {/* Metrics footer */}
      <div className="pt-3 border-t border-slate-800 grid grid-cols-3 gap-2 text-center text-[10px] text-slate-400">
        <div>
          <span className="text-slate-500">Words:</span> <strong className="text-white">{result.metrics.wordCount}</strong>
        </div>
        <div>
          <span className="text-slate-500">Density:</span> <strong className="text-white">{result.metrics.keywordDensity}%</strong>
        </div>
        <div>
          <span className="text-slate-500">Read Time:</span> <strong className="text-white">{result.metrics.readingTimeMinutes} min</strong>
        </div>
      </div>

    </div>
  )
}
