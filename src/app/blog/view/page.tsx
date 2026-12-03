'use client'

import { Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import { BlogPostDetailView } from '@/components/blog/BlogPostDetailView'

function BlogPostQueryReader() {
  const params = useSearchParams()
  const slug = params.get('slug') || ''
  return <BlogPostDetailView slug={slug} />
}

export default function DynamicBlogPostViewPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-white" />}>
      <BlogPostQueryReader />
    </Suspense>
  )
}
