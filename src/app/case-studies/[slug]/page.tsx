import { store } from '@/lib/data'
import { notFound } from 'next/navigation'
import { CaseStudyDetailView } from '@/components/case-studies/CaseStudyDetailView'

export function generateStaticParams() {
  return store.caseStudies.map((c) => ({ slug: c.slug }))
}

export default async function CaseStudyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const study = store.caseStudies.find((c) => c.slug === slug)
  if (!study) notFound()

  return <CaseStudyDetailView slug={slug} initialStudy={study} />
}
