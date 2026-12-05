import type { Metadata } from 'next'
import { fetchCaseStudyBySlug, fetchRedirectByPath } from '@/lib/strapi'
import { notFound, permanentRedirect } from 'next/navigation'
import { CaseStudyDetailView } from '@/components/case-studies/CaseStudyDetailView'
import { buildPageMetadata, buildSchemaJsonLd } from '@/lib/seo/schema'

export const dynamic = 'force-dynamic'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const study = await fetchCaseStudyBySlug(slug)
  if (!study) return { title: 'Case study not found', robots: { index: false } }

  return buildPageMetadata({
    title: study.title,
    description: study.summary,
    path: `/case-studies/${slug}`,
    seoTitle: study.seoTitle,
    seoDescription: study.seoDescription,
    canonicalUrl: study.canonicalUrl,
    focusKeyword: study.focusKeyword,
    secondaryKeywords: study.secondaryKeywords,
    ogTitle: study.ogTitle,
    ogDescription: study.ogDescription,
    ogImage: study.ogImage,
    twitterCard: study.twitterCard,
    noIndex: study.noIndex,
    noFollow: study.noFollow,
    ogType: 'article',
  })
}

export default async function CaseStudyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const study = await fetchCaseStudyBySlug(slug)
  if (!study) {
    const redir = await fetchRedirectByPath(`/case-studies/${slug}`)
    if (redir) permanentRedirect(redir.toPath)
    notFound()
  }

  const jsonLd = buildSchemaJsonLd({
    schemaType: study.schemaType || 'CaseStudy',
    customSchemaJson: study.customSchemaJson,
    title: study.seoTitle || study.title,
    description: study.seoDescription || study.summary,
    url: study.canonicalUrl || `/case-studies/${slug}`,
    image: study.ogImage,
    datePublished: study.createdAt,
    keywords: [study.focusKeyword, study.secondaryKeywords].filter(Boolean).join(', '),
  })

  return (
    <>
      {jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      )}
      <CaseStudyDetailView slug={slug} initialStudy={study} />
    </>
  )
}
