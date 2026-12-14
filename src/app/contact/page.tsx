import type { Metadata } from 'next'
import { ContactPageView } from '@/components/contact/ContactPageView'
import { fetchGlobalSettings, fetchPageSeo } from '@/lib/strapi'
import { buildPageMetadata, buildSchemaJsonLd } from '@/lib/seo/schema'

export const dynamic = 'force-dynamic'

export async function generateMetadata(): Promise<Metadata> {
  const [pageSeo, settings] = await Promise.all([
    fetchPageSeo('contact'),
    fetchGlobalSettings(),
  ])

  return buildPageMetadata({
    title: pageSeo.seoTitle,
    description: pageSeo.seoDescription,
    path: '/contact',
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

export default async function ContactPage() {
  const [pageSeo, settings] = await Promise.all([
    fetchPageSeo('contact'),
    fetchGlobalSettings(),
  ])

  const jsonLd = buildSchemaJsonLd({
    schemaType: pageSeo.schemaType,
    customSchemaJson: pageSeo.customSchemaJson,
    title: pageSeo.seoTitle,
    description: pageSeo.seoDescription,
    url: pageSeo.canonicalUrl || '/contact',
    image: pageSeo.ogImage || settings.defaultOgImage,
    agencyName: settings.agencyName,
    email: settings.contactEmail,
    phone: settings.contactPhone,
    address: settings.address,
    socialLinks: settings.socialLinks,
  })

  return (
    <>
      {jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      )}
      <ContactPageView h1Override={pageSeo.h1Heading} pageContent={pageSeo} />
    </>
  )
}
