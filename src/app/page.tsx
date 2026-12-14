import type { Metadata } from 'next'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { MHero } from '@/components/home/MHero'
import { MIntro } from '@/components/home/MIntro'
import { MWork } from '@/components/home/MWork'
import { MMethodology } from '@/components/home/MMethodology'
import { MTechnology } from '@/components/home/MTechnology'
import { MAiSearch } from '@/components/home/MAiSearch'
import { MWhyKpi } from '@/components/home/MWhyKpi'
import { MVoice } from '@/components/home/MVoice'
import { MClients } from '@/components/home/MClients'
import { MFaq } from '@/components/mandelo/MFaq'
import { PageCustomSections } from '@/components/sections/PageCustomSections'
import {
  fetchCaseStudies,
  fetchFaqs,
  fetchGlobalSettings,
  fetchPageSeo,
  fetchTestimonials,
  findPageSection,
  getCustomPageSections,
} from '@/lib/strapi'
import { buildPageMetadata, buildSchemaJsonLd } from '@/lib/seo/schema'

const HOME_RESERVED_SECTION_KEYS = [
  'intro',
  'intro-proof',
  'methodology',
  'technology',
  'ai-search',
  'why-kpi',
  'client-voices',
  'clients',
]

export const dynamic = 'force-dynamic'

export async function generateMetadata(): Promise<Metadata> {
  const [pageSeo, settings] = await Promise.all([
    fetchPageSeo('home'),
    fetchGlobalSettings(),
  ])

  return buildPageMetadata({
    title: pageSeo.seoTitle,
    description: pageSeo.seoDescription,
    path: '/',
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

export default async function HomePage() {
  const [allStudies, faqs, testimonials, pageSeo, settings] = await Promise.all([
    fetchCaseStudies(),
    fetchFaqs(),
    fetchTestimonials(),
    fetchPageSeo('home'),
    fetchGlobalSettings(),
  ])
  const studies = allStudies.slice(0, 6)

  const introSection = findPageSection(pageSeo.sections, 'intro', 'sections.rich-text')
  const introProofSection = findPageSection(pageSeo.sections, 'intro-proof', 'sections.stats-bar')
  const methodologySection = findPageSection(pageSeo.sections, 'methodology', 'sections.feature-grid')
  const technologySection = findPageSection(pageSeo.sections, 'technology', 'sections.rich-text')
  const aiSearchSection = findPageSection(pageSeo.sections, 'ai-search', 'sections.feature-grid')
  const whyKpiSection = findPageSection(pageSeo.sections, 'why-kpi', 'sections.feature-grid')
  const voicesSection = findPageSection(pageSeo.sections, 'client-voices', 'sections.rich-text')
  const clientsSection = findPageSection(pageSeo.sections, 'clients', 'sections.stats-bar')
  const extraHomeSections = getCustomPageSections(pageSeo.sections, HOME_RESERVED_SECTION_KEYS)

  const jsonLd = buildSchemaJsonLd({
    schemaType: pageSeo.schemaType,
    customSchemaJson: pageSeo.customSchemaJson,
    title: pageSeo.seoTitle,
    description: pageSeo.seoDescription,
    url: pageSeo.canonicalUrl || '/',
    image: pageSeo.ogImage || settings.defaultOgImage,
    agencyName: settings.agencyName,
    faqs,
    email: settings.contactEmail,
    phone: settings.contactPhone,
    address: settings.address,
    socialLinks: settings.socialLinks,
  })

  return (
    <div className="min-h-screen bg-mandelo-cream text-ink-700 antialiased">
      {jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      )}
      <Navbar logoUrl={settings.brandLogo} />

      <main id="main">
        <MHero
          studies={studies}
          h1Override={pageSeo.h1Heading}
          heroTiles={settings.heroTiles}
          heroContent={pageSeo.hero}
        />
        <MIntro content={introSection} proofContent={introProofSection} />
        <MWork studies={studies} />
        <MMethodology content={methodologySection} />
        <MTechnology studioPhoto={settings.studioPhoto} content={technologySection} />
        <MAiSearch content={aiSearchSection} />
        <MWhyKpi content={whyKpiSection} />
        <MVoice content={voicesSection} testimonials={testimonials} />
        <MClients studies={studies} content={clientsSection} />
        <PageCustomSections blocks={extraHomeSections} />
        <MFaq faqs={faqs} />
      </main>

      <Footer studioPhotoUrl={settings.footerStudioPhoto || settings.studioPhoto} />
    </div>
  )
}
