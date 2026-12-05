import type { Metadata } from 'next'
import { fetchRedirectByPath, fetchServiceBySlug } from '@/lib/strapi'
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

  const liveService = await fetchServiceBySlug(slug)
  const seoSource = liveService || service
  const jsonLd = buildSchemaJsonLd({
    schemaType: seoSource.schemaType || 'Service',
    customSchemaJson: seoSource.customSchemaJson,
    title: seoSource.seoTitle || seoSource.title,
    description: seoSource.seoDescription || seoSource.shortDesc,
    url: seoSource.canonicalUrl || `/services/${category}/${slug}`,
    image: seoSource.ogImage || seoSource.image,
    keywords: [seoSource.focusKeyword, seoSource.secondaryKeywords].filter(Boolean).join(', '),
  })

  const siblings = servicesByCategory(group.category).filter((s) => s.slug !== service.slug)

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
        <ServiceDetailPage service={service} group={group} siblings={siblings} />
      </main>
      <Footer />
    </div>
  )
}
