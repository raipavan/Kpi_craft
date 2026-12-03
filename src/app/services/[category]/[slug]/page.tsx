import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { ServiceDetailPage } from '@/components/services/ServiceDetailPage'
import { store } from '@/lib/data'
import {
  findService,
  practiceGroups,
  serviceRouteParams,
  servicesByCategory,
} from '@/lib/services'

/** Static export: only the enumerated pairs exist, everything else is a 404. */
export const dynamicParams = false

export function generateStaticParams() {
  return serviceRouteParams()
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string; slug: string }>
}): Promise<Metadata> {
  const { category, slug } = await params
  const service = findService(slug)
  if (!service) return { title: 'Service not found', robots: { index: false } }

  // The root layout applies `%s | KPI Kraft`, so the stored suffix is dropped.
  const brandSuffix = `| ${store.siteSettings.agencyName}`
  const rawTitle = service.seoTitle || service.title
  const title = rawTitle.endsWith(brandSuffix)
    ? rawTitle.slice(0, -brandSuffix.length).trim()
    : rawTitle

  return {
    title,
    description: service.seoDescription || service.shortDesc,
    keywords: service.focusKeyword || undefined,
    alternates: { canonical: `/services/${category}/${slug}` },
    openGraph: {
      title: service.seoTitle || service.title,
      description: service.seoDescription || service.shortDesc,
      type: 'website',
      images: service.image ? [{ url: service.image }] : undefined,
    },
  }
}

export default async function ServiceDetailRoute({
  params,
}: {
  params: Promise<{ category: string; slug: string }>
}) {
  const { category, slug } = await params
  const service = findService(slug)
  const group = practiceGroups().find((g) => g.slug === category)

  if (!service || !group || service.category !== group.category) notFound()

  const siblings = servicesByCategory(group.category).filter((s) => s.slug !== service.slug)

  return (
    <div className="flex min-h-screen flex-col bg-paper text-ink-700">
      <Navbar />
      <main id="main" className="flex-1">
        <ServiceDetailPage service={service} group={group} siblings={siblings} />
      </main>
      <Footer />
    </div>
  )
}
