import type { Metadata } from 'next'
import { fetchCaseStudies, fetchRedirectByPath, fetchServiceBySlug, fetchServicesList } from '@/lib/strapi'
import { notFound, permanentRedirect } from 'next/navigation'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { ServiceDetailPage } from '@/components/services/ServiceDetailPage'
import { buildPageMetadata, buildSchemaJsonLd } from '@/lib/seo/schema'
import {
  findService,
  practiceGroups,
  servicesByCategory,
} from '@/lib/services'

export const dynamic = 'force-dynamic'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string; slug: string }>
}): Promise<Metadata> {
  const { category, slug } = await params
  const service = (await fetchServiceBySlug(slug)) || findService(slug)
  if (!service) return { title: 'Service not found', robots: { index: false } }

  return buildPageMetadata({
    title: service.title,
    description: service.shortDesc,
    path: `/services/${category}/${slug}`,
    seoTitle: service.seoTitle,
    seoDescription: service.seoDescription,
    canonicalUrl: service.canonicalUrl,
    focusKeyword: service.focusKeyword,
    secondaryKeywords: service.secondaryKeywords,
    ogTitle: service.ogTitle,
    ogDescription: service.ogDescription,
    ogImage: service.ogImage || service.image,
    twitterCard: service.twitterCard,
    noIndex: service.noIndex,
    noFollow: service.noFollow,
    ogType: 'website',
  })
}

export default async function ServiceDetailRoute({
  params,
}: {
  params: Promise<{ category: string; slug: string }>
}) {
  const { category, slug } = await params
  const service = findService(slug)
  const group = practiceGroups().find((g) => g.slug === category)

  if (!service || !group || service.category !== group.category) {
    const redir = await fetchRedirectByPath(`/services/${category}/${slug}`)
    if (redir) permanentRedirect(redir.toPath)
    notFound()
  }

  const [liveService, allStudies, allServices] = await Promise.all([
    fetchServiceBySlug(slug),
    fetchCaseStudies(),
    fetchServicesList(),
  ])
  const mergedService = liveService
    ? {
        ...service,
        ...liveService,
        detail: liveService.detail || service.detail,
        outcomes:
          liveService.outcomes && liveService.outcomes.length > 0
            ? liveService.outcomes
            : service.outcomes,
      }
    : service
  const seoSource = mergedService
  const jsonLd = buildSchemaJsonLd({
    schemaType: seoSource.schemaType || 'Service',
    customSchemaJson: seoSource.customSchemaJson,
    title: seoSource.seoTitle || seoSource.title,
    description: seoSource.seoDescription || seoSource.shortDesc,
    url: seoSource.canonicalUrl || `/services/${category}/${slug}`,
    image: seoSource.ogImage || seoSource.image,
    keywords: [seoSource.focusKeyword, seoSource.secondaryKeywords].filter(Boolean).join(', '),
  })

  const liveSiblings = allServices.filter((s) => s.category === group.category && s.slug !== service.slug)
  const siblings =
    liveSiblings.length > 0
      ? liveSiblings
      : servicesByCategory(group.category).filter((s) => s.slug !== service.slug)

  return (
    <div className="flex min-h-screen flex-col bg-paper text-ink-700">
      {jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      )}
      <Navbar />
      <main id="main" className="flex-1">
        <ServiceDetailPage
          service={mergedService}
          group={group}
          siblings={siblings}
          caseStudies={allStudies}
        />
      </main>
      <Footer />
    </div>
  )
}
