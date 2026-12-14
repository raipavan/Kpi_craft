import type { Metadata } from 'next'
import { PricingPageView } from '@/components/pricing/PricingPageView'
import { fetchGlobalSettings, fetchPageSeo } from '@/lib/strapi'
import { buildPageMetadata, buildSchemaJsonLd } from '@/lib/seo/schema'

export const dynamic = 'force-dynamic'

export async function generateMetadata(): Promise<Metadata> {
  const [pageSeo, settings] = await Promise.all([
    fetchPageSeo('pricing'),
    fetchGlobalSettings(),
  ])

  return buildPageMetadata({
    title: pageSeo.seoTitle,
    description: pageSeo.seoDescription,
    path: '/pricing',
    seoTitle: pageSeo.seoTitle,
    seoDescription: pageSeo.seoDescription,
    canonicalUrl: pageSeo.canonicalUrl,
    focusKeyword: pageSeo.focusKeyword,
    secondaryKeywords: pageSeo.secondaryKeywords,
    ogTitle: pageSeo.ogTitle,
    ogDescription: pageSeo.ogDescription,
    ogImage: pageSeo.ogImage || settings.defaultOgImage,
    twitterCard: pageSeo.twitterCard,
    noIndex: pageSeo.noIndex,
    noFollow: pageSeo.noFollow,
    agencyName: settings.agencyName,
  })
}

export default async function PricingPage() {
  const [pageSeo, settings] = await Promise.all([
    fetchPageSeo('pricing'),
    fetchGlobalSettings(),
  ])

  const jsonLd = buildSchemaJsonLd({
    schemaType: pageSeo.schemaType,
    customSchemaJson: pageSeo.customSchemaJson,
    title: pageSeo.seoTitle,
    description: pageSeo.seoDescription,
    url: pageSeo.canonicalUrl || '/pricing',
    image: pageSeo.ogImage || settings.defaultOgImage,
    agencyName: settings.agencyName,
  })

  return (
    <>
      {jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      )}
      <PricingPageView h1Override={pageSeo.h1Heading} pageContent={pageSeo} />
    </>
  )
}
