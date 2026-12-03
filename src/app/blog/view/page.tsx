'use client'

import { Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { Rule } from '@/components/ui/SectionShell'
import { BlogPostDetailView } from '@/components/blog/BlogPostDetailView'

function BlogPostQueryReader() {
  const params = useSearchParams()
  const slug = params.get('slug') || ''
  return <BlogPostDetailView slug={slug} />
}

/** useSearchParams suspends while prerendering, so the fallback carries the page chrome. */
function Fallback() {
  return (
    <div className="flex min-h-screen flex-col bg-paper text-ink-700">
      <Navbar />
      <main id="main" className="flex-1">
        <div className="mx-auto w-full max-w-measure px-5 py-24 sm:px-8">
          <Rule className="mb-8" />
          <p className="t-label mb-4 flex items-center gap-2.5">
            <span aria-hidden className="h-1.5 w-1.5 bg-signal" />
            Journal
          </p>
          <h1 className="t-display text-[2rem] sm:text-[2.75rem]">Opening the entry</h1>
          <p className="t-body mt-5 max-w-xl">
            Loading the article for this link. If nothing appears, the entry may have been unpublished.
          </p>
        </div>
      </main>
      <Footer />
    </div>
  )
}

export default function DynamicBlogPostViewPage() {
  return (
    <Suspense fallback={<Fallback />}>
      <BlogPostQueryReader />
    </Suspense>
  )
}
