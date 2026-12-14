import type { Metadata } from 'next'
import { CategoryServicesView } from '@/components/services/CategoryServicesView'
import {
  fetchFaqs,
  fetchGlobalSettings,
  fetchPageSeo,
  fetchServicesList,
  type PageSeoKey,
} from '@/lib/strapi'
import { buildPageMetadata, buildSchemaJsonLd } from '@/lib/seo/schema'

export async function generatePracticeMetadata(pageKey: PageSeoKey): Promise<Metadata> {
  const [pageSeo, settings] = await Promise.all([
    fetchPageSeo(pageKey),
    fetchGlobalSettings(),
  ])

  return buildPageMetadata({
    title: pageSeo.seoTitle,
    description: pageSeo.seoDescription,
    path: pageSeo.path,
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

export async function renderPracticePage({
  pageKey,
  initialCategory,
}: {
  pageKey: PageSeoKey
  initialCategory: string
}) {
  const [allServices, faqs, pageSeo, settings] = await Promise.all([
    fetchServicesList(),
    fetchFaqs(),
    fetchPageSeo(pageKey),
    fetchGlobalSettings(),
  ])

  const jsonLd = buildSchemaJsonLd({
    schemaType: pageSeo.schemaType,
    customSchemaJson: pageSeo.customSchemaJson,
    title: pageSeo.seoTitle,
    description: pageSeo.seoDescription,
    url: pageSeo.canonicalUrl || pageSeo.path,
    image: pageSeo.ogImage || settings.defaultOgImage,
    agencyName: settings.agencyName,
    faqs,
  })

  return (
    <>
      {jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      )}
      <CategoryServicesView
        initialCategory={initialCategory}
        services={allServices}
        faqs={faqs}
        h1Override={pageSeo.h1Heading}
        pageContent={pageSeo}
      />
    </>
  )
}
