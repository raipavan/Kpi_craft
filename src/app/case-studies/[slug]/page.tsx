import { fetchCaseStudyBySlug } from '@/lib/strapi'
import { notFound } from 'next/navigation'
import { CaseStudyDetailView } from '@/components/case-studies/CaseStudyDetailView'

export const dynamic = 'force-dynamic'

export default async function CaseStudyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const study = await fetchCaseStudyBySlug(slug)
  if (!study) notFound()

  return <CaseStudyDetailView slug={slug} initialStudy={study} />
}
