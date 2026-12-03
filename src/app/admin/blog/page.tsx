'use client'

import { useState, useEffect } from 'react'
import { OnPageSeoAnalyzerPanel } from '@/components/admin/OnPageSeoAnalyzerPanel'
import { Save, Plus, ArrowLeft, CheckCircle2, Clock } from 'lucide-react'
import Link from 'next/link'

interface Post {
  id: string
  slug: string
  title: string
  excerpt: string
  content: string
  category: string
  authorName: string
  focusKeyword: string
  seoTitle: string
  seoDescription: string
  seoScore: number
}

export default function AdminBlogManagerPage() {
  const [posts, setPosts] = useState<Post[]>([])
  const [activePost, setActivePost] = useState<Post | null>(null)
  const [saving, setSaving] = useState(false)
  const [savedSuccess, setSavedSuccess] = useState(false)

  const fetchPosts = async () => {
    try {
      const res = await fetch('/api/cms/posts')
      const data = await res.json()
      if (data.items) {
        setPosts(data.items)
        if (!activePost && data.items.length > 0) {
          setActivePost(data.items[0])
        }
      }
    } catch {}
  }

  useEffect(() => {
    fetchPosts()
  }, [])

  const handleSave = async () => {
    if (!activePost) return
    setSaving(true)
    setSavedSuccess(false)
    try {
      const res = await fetch('/api/cms/posts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(activePost),
      })
      if (res.ok) {
        setSavedSuccess(true)
        fetchPosts()
        setTimeout(() => setSavedSuccess(false), 2500)
      }
    } finally {
      setSaving(false)
    }
  }

  const handleNew = () => {
    const newPost: Post = {
      id: '',
      slug: `new-playbook-${Date.now().toString().slice(-4)}`,
      title: 'New Digital Marketing Playbook',
      excerpt: 'Short excerpt summarizing high-impact growth strategy.',
      content: '## Opening Section\n\nExplain key insights, statistics, and tactical takeaways here.',
      category: 'SEO & Organic Growth',
      authorName: 'Alex Rivera',
      focusKeyword: 'digital marketing playbook',
      seoTitle: 'Digital Marketing Playbook 2026 | KPI Craft',
      seoDescription: 'Comprehensive tactical playbook on digital marketing, AI search optimization, and conversion growth.',
      seoScore: 85,
    }
    setActivePost(newPost)
  }

  return (
    <div className="space-y-8">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-white tracking-tight">Blog &amp; Playbooks Editor</h1>
          <p className="text-xs text-slate-400 mt-1">
            Edit content with our built-in real-time On-Page RankMath/Yoast SEO Analyzer engine.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handleNew}
            className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Create New Post</span>
          </button>

          <button
            type="button"
            onClick={handleSave}
            disabled={saving || !activePost}
            className="px-5 py-2 rounded-xl bg-lime-400 hover:bg-lime-300 text-slate-950 font-bold text-xs flex items-center gap-2 shadow-md shadow-lime-500/20 cursor-pointer disabled:opacity-50"
          >
            <Save className="w-4 h-4" />
            <span>{saving ? 'Saving...' : 'Save & Sync SEO'}</span>
          </button>
        </div>
      </div>

      {savedSuccess && (
        <div className="p-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4" />
          <span>Post updated and live on /blog/{activePost?.slug}!</span>
        </div>
      )}

      {/* Split: Post Selector List + Editor & SEO Analyzer */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Post Selector list */}
        <div className="lg:col-span-3 rounded-3xl bg-slate-900/90 border border-white/10 p-4 space-y-2">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-400 px-2 py-1">
            Articles ({posts.length})
          </div>
          <div className="space-y-1.5 max-h-[600px] overflow-y-auto">
            {posts.map((p) => {
              const isSelected = activePost?.slug === p.slug
              return (
                <button
                  key={p.slug}
                  type="button"
                  onClick={() => setActivePost(p)}
                  className={`w-full p-3 rounded-2xl text-left text-xs transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-slate-800 border border-lime-400/40 text-white'
                      : 'bg-slate-950/60 hover:bg-slate-900 text-slate-300 border border-transparent'
                  }`}
                >
                  <div className="font-bold line-clamp-1">{p.title}</div>
                  <div className="flex items-center justify-between text-[10px] text-slate-500 mt-2">
                    <span>{p.category}</span>
                    <span className="font-mono text-lime-400 font-bold">{p.seoScore}/100</span>
                  </div>
                </button>
              )
            })}
          </div>
        </div>

        {/* Center: Main Editor Form */}
        {activePost ? (
          <div className="lg:col-span-5 space-y-5 rounded-3xl glass-panel p-6 sm:p-8 border border-white/10">
            
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-300">Article Title</label>
              <input
                type="text"
                value={activePost.title}
                onChange={(e) => setActivePost({ ...activePost, title: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs font-bold focus:outline-none focus:border-lime-400"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-300">URL Slug</label>
                <input
                  type="text"
                  value={activePost.slug}
                  onChange={(e) => setActivePost({ ...activePost, slug: e.target.value })}
                  className="w-full px-4 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs font-mono focus:outline-none focus:border-lime-400"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-300">Category</label>
                <input
                  type="text"
                  value={activePost.category}
                  onChange={(e) => setActivePost({ ...activePost, category: e.target.value })}
                  className="w-full px-4 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs focus:outline-none focus:border-lime-400"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-300">Excerpt</label>
              <textarea
                rows={2}
                value={activePost.excerpt}
                onChange={(e) => setActivePost({ ...activePost, excerpt: e.target.value })}
                className="w-full px-4 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs focus:outline-none focus:border-lime-400"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-300">Article Content (Markdown)</label>
              <textarea
                rows={12}
                value={activePost.content}
                onChange={(e) => setActivePost({ ...activePost, content: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 text-xs font-mono focus:outline-none focus:border-lime-400 leading-relaxed"
              />
            </div>

            <div className="pt-4 border-t border-slate-800 space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-lime-400">
                SEO Metadata Fields
              </h3>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-300">Target Focus Keyword</label>
                <input
                  type="text"
                  value={activePost.focusKeyword}
                  onChange={(e) => setActivePost({ ...activePost, focusKeyword: e.target.value })}
                  placeholder="e.g. google ai overviews seo playbook"
                  className="w-full px-4 py-2 rounded-xl bg-slate-950 border border-slate-800 text-lime-400 font-semibold text-xs focus:outline-none focus:border-lime-400"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-300">SEO Title Tag</label>
                <input
                  type="text"
                  value={activePost.seoTitle}
                  onChange={(e) => setActivePost({ ...activePost, seoTitle: e.target.value })}
                  className="w-full px-4 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs focus:outline-none focus:border-lime-400"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-300">Meta Description</label>
                <textarea
                  rows={2}
                  value={activePost.seoDescription}
                  onChange={(e) => setActivePost({ ...activePost, seoDescription: e.target.value })}
                  className="w-full px-4 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs focus:outline-none focus:border-lime-400"
                />
              </div>
            </div>

          </div>
        ) : (
          <div className="lg:col-span-5 p-12 text-center text-slate-400">Select a post to edit</div>
        )}

        {/* Right Column: Live On-Page SEO Analyzer Panel */}
        <div className="lg:col-span-4 sticky top-6">
          {activePost && (
            <OnPageSeoAnalyzerPanel
              content={activePost.content}
              focusKeyword={activePost.focusKeyword}
              seoTitle={activePost.seoTitle}
              seoDescription={activePost.seoDescription}
              slug={activePost.slug}
              onScoreChange={(score) => {
                if (activePost.seoScore !== score) {
                  setActivePost((prev) => (prev ? { ...prev, seoScore: score } : null))
                }
              }}
            />
          )}
        </div>

      </div>

    </div>
  )
}
