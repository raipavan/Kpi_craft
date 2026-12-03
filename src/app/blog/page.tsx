'use client'

import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { store } from '@/lib/data'
import { fetchBlogPosts } from '@/lib/strapi'
import { useStrapiData } from '@/lib/useStrapiData'
import { ArrowUpRight, Clock } from 'lucide-react'
import Link from 'next/link'

const INITIAL_POSTS = store.blogPosts.filter((p) => p.published)
const STATIC_POST_SLUGS = new Set(store.blogPosts.map((p) => p.slug))

function getBlogPostHref(slug: string) {
  return STATIC_POST_SLUGS.has(slug)
    ? `/blog/${slug}`
    : `/blog/view?slug=${encodeURIComponent(slug)}`
}

export default function BlogPage() {
  const posts = useStrapiData(fetchBlogPosts, INITIAL_POSTS)

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#334155]">
      <Navbar />
      <main className="flex-1 py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto space-y-16">
          
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-display font-bold uppercase tracking-wider bg-[#FEDA15] text-[#334155]">
              Agency Playbooks &amp; Research
            </span>
            <h1 className="font-display text-4xl sm:text-6xl font-extrabold text-[#334155] tracking-tight">
              Search &amp; Growth Insights
            </h1>
            <p className="text-[#374151] text-base sm:text-lg font-medium">
              Tactical engineering playbooks on Google AI Overviews, bento design psychology, server-side CAPI tracking, and technical SEO architecture.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {posts.map((post) => {
              const href = getBlogPostHref(post.slug)
              return (
                <article
                  key={post.slug}
                  className="rounded-3xl bg-[#F3F4F6] p-8 border border-slate-200 shadow-sm hover:shadow-xl hover:border-[#FEDA15] hover:-translate-y-1 transition-all flex flex-col justify-between group"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between text-xs">
                      <span className="px-3 py-1 rounded-full text-[11px] font-display font-bold bg-[#334155] text-[#FEDA15]">
                        {post.category}
                      </span>
                      <span className="flex items-center gap-1.5 text-[#374151] text-xs font-medium">
                        <Clock className="w-3.5 h-3.5 text-[#334155]" />
                        {post.readTime}
                      </span>
                    </div>

                    <h2 className="font-display text-2xl font-bold text-[#334155] group-hover:text-[#334155] transition-colors leading-snug">
                      <Link href={href}>
                        {post.title}
                      </Link>
                    </h2>

                    <p className="text-sm text-[#374151] leading-relaxed font-medium">
                      {post.excerpt}
                    </p>

                    <div className="pt-2 flex items-center gap-2 text-xs text-[#374151]">
                      <span>By {post.authorName}</span>
                      <span>•</span>
                      <span className="text-[#334155] font-semibold">{post.category}</span>
                    </div>
                  </div>

                  <div className="mt-8 pt-4 border-t border-slate-200 flex items-center justify-between">
                    <Link
                      href={href}
                      className="inline-flex items-center gap-1.5 text-xs font-display font-bold text-[#334155] group-hover:text-[#334155] transition-colors"
                    >
                      <span>Read Article</span>
                      <ArrowUpRight className="w-4 h-4 text-[#FEDA15] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </Link>
                    <span className="text-[10px] font-mono text-[#374151]/70">
                      Editorial Journal
                    </span>
                  </div>
                </article>
              )
            })}
          </div>

        </div>
      </main>
      <Footer />
    </div>
  )
}
