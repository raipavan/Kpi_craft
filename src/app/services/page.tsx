import type { Metadata } from 'next'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { MServicesPage } from '@/components/mandelo/MServicesPage'
import { practiceGroups } from '@/lib/services'
import { fetchFaqs, fetchGlobalSettings, fetchPageSeo, fetchServicesList } from '@/lib/strapi'
import { buildPageMetadata, buildSchemaJsonLd } from '@/lib/seo/schema'

export const dynamic = 'force-dynamic'

export async function generateMetadata(): Promise<Metadata> {
  const [pageSeo, settings] = await Promise.all([
    fetchPageSeo('services'),
    fetchGlobalSettings(),
  ])

  return buildPageMetadata({
    title: pageSeo.seoTitle,
    description: pageSeo.seoDescription,
    path: '/services',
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

export default async function ServicesPage() {
  const [allServices, faqs, pageSeo, settings] = await Promise.all([
    fetchServicesList(),
    fetchFaqs(),
    fetchPageSeo('services'),
    fetchGlobalSettings(),
  ])

  const jsonLd = buildSchemaJsonLd({
    schemaType: pageSeo.schemaType,
    customSchemaJson: pageSeo.customSchemaJson,
    title: pageSeo.seoTitle,
    description: pageSeo.seoDescription,
    url: pageSeo.canonicalUrl || '/services',
    image: pageSeo.ogImage || settings.defaultOgImage,
    agencyName: settings.agencyName,
    faqs,
  })

  return (
    <div className="flex min-h-screen flex-col bg-mandelo-cream text-ink-700">
      {jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      )}
      <Navbar />
      <main id="main" className="flex-1">
        <MServicesPage
          services={allServices}
          groups={practiceGroups()}
          faqs={faqs}
          h1Override={pageSeo.h1Heading}
          pageContent={pageSeo}
        />
      </main>
      <Footer />
    </div>
  )
}
