'use client'

import { useState, useEffect } from 'react'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { fetchBlogPostBySlug } from '@/lib/strapi'
import type { BlogPostData } from '@/lib/data'
import { ArrowLeft, Clock, User } from 'lucide-react'
import Link from 'next/link'

export function BlogPostDetailView({
  slug,
  initialPost,
}: {
  slug: string
  initialPost?: BlogPostData | null
}) {
  const [post, setPost] = useState<BlogPostData | null>(initialPost || null)
  const [loading, setLoading] = useState(!initialPost)

  useEffect(() => {
    if (!slug) return
    let active = true
    fetchBlogPostBySlug(slug)
      .then((live) => {
        if (active && live) setPost(live)
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [slug])

  if (loading && !post) {
    return (
      <div className="min-h-screen flex flex-col bg-white text-[#334155]">
        <Navbar />
        <main className="flex-1 py-24 px-4 text-center text-sm text-[#374151]">
          Loading article...
        </main>
        <Footer />
      </div>
    )
  }

  if (!post) {
    return (
      <div className="min-h-screen flex flex-col bg-white text-[#334155]">
        <Navbar />
        <main className="flex-1 py-24 px-4 text-center space-y-4">
          <h1 className="font-display text-2xl font-bold">Article Not Found</h1>
          <Link href="/blog" className="text-xs font-bold underline">
            Back to Insights
          </Link>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#334155]">
      <Navbar />
      <main className="flex-1 py-16 px-4 sm:px-6 lg:px-8">
        <article className="max-w-3xl mx-auto space-y-8">
          
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-xs font-display font-semibold text-[#374151] hover:text-[#334155] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Insights</span>
          </Link>

          <header className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="px-3 py-1 rounded-full text-xs font-display font-bold bg-[#FEDA15] text-[#334155]">
                {post.category}
              </span>
              <span className="text-xs text-[#374151] flex items-center gap-1 font-medium">
                <Clock className="w-3.5 h-3.5 text-[#334155]" />
                {post.readTime}
              </span>
            </div>
            <h1 className="font-display text-3xl sm:text-5xl font-black text-[#334155] tracking-tight leading-tight">
              {post.title}
            </h1>
            <div className="flex items-center gap-4 text-xs text-[#374151] pt-2 border-b border-slate-200 pb-4">
              <span className="flex items-center gap-1.5 text-[#334155] font-semibold">
                <User className="w-3.5 h-3.5 text-[#334155]" />
                {post.authorName}
              </span>
              <span>•</span>
              <span>Published {new Date(post.createdAt).toLocaleDateString()}</span>
            </div>
          </header>

          <div className="p-8 sm:p-12 rounded-3xl bg-[#F3F4F6] border border-slate-200 shadow-sm space-y-6 text-[#374151] text-base sm:text-lg leading-relaxed whitespace-pre-line font-medium">
            {post.content}
          </div>

        </article>
      </main>
      <Footer />
    </div>
  )
}
