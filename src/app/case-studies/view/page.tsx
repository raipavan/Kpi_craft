'use client'

import { Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { Rule } from '@/components/ui/SectionShell'
import { CaseStudyDetailView } from '@/components/case-studies/CaseStudyDetailView'

function CaseStudyQueryReader() {
  const params = useSearchParams()
  const slug = params.get('slug') || ''
  return <CaseStudyDetailView slug={slug} />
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
            Selected work
          </p>
          <h1 className="t-display text-[2rem] sm:text-[2.75rem]">Opening the dossier</h1>
          <p className="t-body mt-5 max-w-xl">
            Loading the case study for this link. If nothing appears, the engagement may be unpublished.
          </p>
        </div>
      </main>
      <Footer />
    </div>
  )
}

export default function DynamicCaseStudyViewPage() {
  return (
    <Suspense fallback={<Fallback />}>
      <CaseStudyQueryReader />
    </Suspense>
  )
}
