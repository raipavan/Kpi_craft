'use client'

import { Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import { CaseStudyDetailView } from '@/components/case-studies/CaseStudyDetailView'

function CaseStudyQueryReader() {
  const params = useSearchParams()
  const slug = params.get('slug') || ''
  return <CaseStudyDetailView slug={slug} />
}

export default function DynamicCaseStudyViewPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-white" />}>
      <CaseStudyQueryReader />
    </Suspense>
  )
}
