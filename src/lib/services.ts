import { store, type ServiceData } from '@/lib/data'

/**
 * Single source of truth for the nested services information architecture:
 * /services/<category-slug>/<service-slug>/
 * Shared by the static route params, the navbar sitemap menu, the footer and
 * every internal link, so a slug change lands in one place.
 */

export const CATEGORY_ORDER = [
  'Digital Marketing',
  'Brand Performance',
  'Social Media Marketing',
  'Consulting',
  'SEO',
] as const

/** Practice number, matching the navbar mega-menu and the category pages. */
export const PRACTICE_NUMBERS: Record<string, string> = {
  'Digital Marketing': '01',
  'Brand Performance': '02',
  'Social Media Marketing': '03',
  Consulting: '04',
  SEO: '05',
}

export const CATEGORY_SLUGS: Record<string, string> = {
  'Digital Marketing': 'digital-marketing',
  'Brand Performance': 'brand-performance',
  'Social Media Marketing': 'social-media-marketing',
  Consulting: 'consulting',
  SEO: 'seo',
}

export const CATEGORY_BY_SLUG: Record<string, string> = Object.fromEntries(
  Object.entries(CATEGORY_SLUGS).map(([label, slug]) => [slug, label])
)

export function toKebab(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

export function categorySlug(category: string): string {
  return CATEGORY_SLUGS[category] ?? toKebab(category)
}

export function categoryLabel(slug: string): string | undefined {
  return CATEGORY_BY_SLUG[slug]
}

/**
 * A service whose slug restates its own practice is the practice overview
 * itself — it links to the hub instead of rendering a duplicate page.
 */
export function isPracticeHub(service: { slug: string; category: string }): boolean {
  return service.slug === categorySlug(service.category)
}

export function serviceHref(service: { slug: string; category: string }): string {
  const cat = categorySlug(service.category)
  return isPracticeHub(service) ? `/services/${cat}` : `/services/${cat}/${service.slug}`
}

export function hubHref(category: string): string {
  return `/services/${categorySlug(category)}`
}

export function publishedServices(): ServiceData[] {
  return store.services.filter((s) => s.published).sort((a, b) => a.order - b.order)
}

export function servicesByCategory(category: string): ServiceData[] {
  return publishedServices().filter((s) => s.category === category)
}

export function findService(slug: string): ServiceData | undefined {
  return publishedServices().find((s) => s.slug === slug)
}

export type PracticeGroup = {
  category: string
  num: string
  href: string
  slug: string
  services: ServiceData[]
}

/** Practices in sitemap order, each carrying the capabilities listed under it. */
export function practiceGroups(): PracticeGroup[] {
  const grouped = new Map<string, ServiceData[]>()
  for (const service of publishedServices()) {
    const list = grouped.get(service.category) ?? []
    list.push(service)
    grouped.set(service.category, list)
  }

  const ordered = [...grouped.keys()].sort((a, b) => {
    const ai = CATEGORY_ORDER.indexOf(a as (typeof CATEGORY_ORDER)[number])
    const bi = CATEGORY_ORDER.indexOf(b as (typeof CATEGORY_ORDER)[number])
    if (ai !== -1 && bi !== -1) return ai - bi
    if (ai !== -1) return -1
    if (bi !== -1) return 1
    return a.localeCompare(b)
  })

  return ordered.map((category) => ({
    category,
    slug: categorySlug(category),
    num: PRACTICE_NUMBERS[category] ?? String(grouped.size),
    href: hubHref(category),
    services: grouped.get(category) ?? [],
  }))
}

/** Valid [category, slug] pairs for generateStaticParams (hub aliases excluded). */
export function serviceRouteParams(): { category: string; slug: string }[] {
  return publishedServices()
    .filter((s) => !isPracticeHub(s) && Boolean(s.slug))
    .map((s) => ({ category: categorySlug(s.category), slug: s.slug }))
}

export function isValidRoute(category: string, slug: string): boolean {
  const service = findService(slug)
  if (!service) return false
  return categorySlug(service.category) === category
}
