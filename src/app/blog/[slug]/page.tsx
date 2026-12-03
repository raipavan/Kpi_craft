import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { store } from '@/lib/data'
import { notFound } from 'next/navigation'
import { ArrowLeft, Clock, User } from 'lucide-react'
import Link from 'next/link'

export function generateStaticParams() {
  return store.blogPosts.map((p) => ({ slug: p.slug }))
}

export default async function BlogPostDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const post = store.blogPosts.find((p) => p.slug === slug)

  if (!post) notFound()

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

          {/* Article Content */}
          <div className="p-8 sm:p-12 rounded-3xl bg-[#F3F4F6] border border-slate-200 shadow-sm space-y-6 text-[#374151] text-base sm:text-lg leading-relaxed whitespace-pre-line font-medium">
            {post.content}
          </div>

        </article>
      </main>
      <Footer />
    </div>
  )
}
