import {
  store,
  type ServiceData,
  type CaseStudyData,
  type BlogPostData,
  type FaqItemData,
} from '@/lib/data'
import { CORE_SERVICES, type CoreServiceItem } from '@/components/services/ServicesHoverShowcase'

/**
 * Base URL for Strapi v5 REST API.
 * Set NEXT_PUBLIC_STRAPI_URL in .env (defaults to http://localhost:1337).
 */
export const STRAPI_URL = (
  process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337'
).replace(/\/$/, '')

export interface StrapiMedia {
  id?: number
  documentId?: string
  url?: string
  alternativeText?: string | null
  width?: number
  height?: number
}

/**
 * Resolves Strapi v5 Media URLs:
 * - Local Strapi uploads return relative paths (/uploads/img.png) -> prepends STRAPI_URL
 * - Cloud providers (S3 / Cloudinary) return full https:// URLs -> returned as-is
 */
export function resolveMediaUrl(media?: StrapiMedia | null, fallback = ''): string {
  const url = media?.url
  if (!url) return fallback
  return url.startsWith('http') ? url : `${STRAPI_URL}${url}`
}

/**
 * Generic Strapi v5 REST fetcher.
 * Strapi v5 returns flat entries directly inside `json.data` (no v4 `.attributes` nesting).
 * Returns `null` cleanly if Strapi is offline or unreachable so static fallbacks take over.
 */
export async function fetchStrapi<T>(
  endpoint: string,
  queryParams?: Record<string, string>
): Promise<T | null> {
  try {
    const path = endpoint.startsWith('/') ? endpoint : `/${endpoint}`
    const url = new URL(`${STRAPI_URL}/api${path}`)
    if (queryParams) {
      for (const [key, value] of Object.entries(queryParams)) {
        url.searchParams.set(key, value)
      }
    }

    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), 4500)

    const headers: Record<string, string> = { Accept: 'application/json' }
    if (typeof window === 'undefined' && process.env.STRAPI_API_TOKEN) {
      headers.Authorization = `Bearer ${process.env.STRAPI_API_TOKEN}`
    }

    const res = await fetch(url.toString(), {
      method: 'GET',
      headers,
      cache: 'no-store',
      signal: controller.signal,
    })
    clearTimeout(timer)

    if (!res.ok) return null
    const json = await res.json()
    return (json?.data ?? null) as T | null
  } catch {
    return null
  }
}

export interface GlobalSettingEntry {
  documentId?: string
  agencyName: string
  tagline: string
  contactEmail: string
  contactPhone: string
  address: string
  whatsappNumber: string
  googleRating: string
  mediaMentions: string[]
  siteUrl: string
  titleTemplate: string
  defaultSeoDescription: string
  defaultOgImage: string
  organizationSchema?: Record<string, unknown> | null
  socialLinks?: string[]
}

export async function fetchGlobalSettings(): Promise<GlobalSettingEntry> {
  const raw = await fetchStrapi<any>('/global-setting', {
    populate: 'defaultOgImage',
  })
  if (!raw) {
    return {
      agencyName: store.siteSettings.agencyName,
      tagline: store.siteSettings.tagline,
      contactEmail: store.siteSettings.contactEmail,
      contactPhone: store.siteSettings.contactPhone,
      address: store.siteSettings.address,
      whatsappNumber: '919876543210',
      googleRating: '4.9 / 5.0',
      mediaMentions: ['FORBES', 'BLOOMBERG', 'TECHCRUNCH', 'ECONOMIC TIMES', 'AHREFS RADAR'],
      siteUrl: process.env.NEXT_PUBLIC_APP_URL || 'https://kpikraft.com',
      titleTemplate: store.siteSettings.titleTemplate,
      defaultSeoDescription: store.siteSettings.tagline,
      defaultOgImage: store.siteSettings.defaultOgImage,
      organizationSchema: null,
      socialLinks: [],
    }
  }

  return {
    documentId: raw.documentId,
    agencyName: raw.agencyName || store.siteSettings.agencyName,
    tagline: raw.tagline || store.siteSettings.tagline,
    contactEmail: raw.contactEmail || store.siteSettings.contactEmail,
    contactPhone: raw.contactPhone || store.siteSettings.contactPhone,
    address: raw.address || store.siteSettings.address,
    whatsappNumber: raw.whatsappNumber || '919876543210',
    googleRating: raw.googleRating || '4.9 / 5.0',
    mediaMentions: Array.isArray(raw.mediaMentions)
      ? raw.mediaMentions
      : ['FORBES', 'BLOOMBERG', 'TECHCRUNCH', 'ECONOMIC TIMES', 'AHREFS RADAR'],
    siteUrl: raw.siteUrl || process.env.NEXT_PUBLIC_APP_URL || 'https://kpikraft.com',
    titleTemplate: raw.titleTemplate || store.siteSettings.titleTemplate,
    defaultSeoDescription: raw.defaultSeoDescription || raw.tagline || store.siteSettings.tagline,
    defaultOgImage: resolveMediaUrl(raw.defaultOgImage, store.siteSettings.defaultOgImage),
    organizationSchema: raw.organizationSchema && typeof raw.organizationSchema === 'object' ? raw.organizationSchema : null,
    socialLinks: Array.isArray(raw.socialLinks) ? raw.socialLinks : [],
  }
}

const CATEGORY_FALLBACK_IMAGES: Record<string, string> = {
  SEO: '/images/services/seo.jpg',
  'Digital Marketing': '/images/services/cro.jpg',
  'Brand Performance': '/images/services/ads.jpg',
  'Social Media Marketing': '/images/services/social.jpg',
  Consulting: '/images/services/web-dev.jpg',
}

const VALID_LOCAL_IMAGES = new Set([
  '/images/services/seo.jpg',
  '/images/services/ai-seo.jpg',
  '/images/services/cro.jpg',
  '/images/services/ads.jpg',
  '/images/services/web-dev.jpg',
  '/images/services/social.jpg',
  '/images/hero-studio.jpg',
])

function pickServiceFallbackImage(fallbackUrl?: string, category?: string, defaultImage = '/images/services/cro.jpg'): string {
  if (fallbackUrl && (fallbackUrl.startsWith('http') || VALID_LOCAL_IMAGES.has(fallbackUrl))) {
    return fallbackUrl
  }
  if (category && CATEGORY_FALLBACK_IMAGES[category]) {
    return CATEGORY_FALLBACK_IMAGES[category]
  }
  return defaultImage
}

export async function fetchHoverServices(): Promise<CoreServiceItem[]> {
  const rawList = await fetchStrapi<any[]>('/services', {
    populate: 'coverImage',
    sort: 'order:asc',
  })
  if (!Array.isArray(rawList) || rawList.length === 0) {
    return CORE_SERVICES
  }

  return rawList.slice(0, 6).map((entry, idx) => {
    const defaultItem = CORE_SERVICES[idx % CORE_SERVICES.length]
    return {
      id: entry.documentId || entry.slug || `srv-${idx}`,
      slug: entry.slug || defaultItem.slug,
      num: entry.num || `0${idx + 1}`,
      title: entry.title || defaultItem.title,
      shortDesc: entry.shortDesc || defaultItem.shortDesc,
      tags: Array.isArray(entry.tags) ? entry.tags : defaultItem.tags,
      metric: entry.metricsBadge || defaultItem.metric,
      metricLabel: entry.metricLabel || defaultItem.metricLabel,
      image: resolveMediaUrl(
        entry.coverImage,
        pickServiceFallbackImage(entry.fallbackImageUrl, entry.category, defaultItem.image)
      ),
      category: entry.category || defaultItem.category,
    }
  })
}

function mapSeoFields(entry: any, fallbackTitle: string, fallbackDescription: string, fallbackImage: string, defaultSchemaType: string) {
  const seo = entry?.seo && typeof entry.seo === 'object' ? entry.seo : {}
  const customSchemaJson = seo.customSchemaJson
    ? typeof seo.customSchemaJson === 'string'
      ? seo.customSchemaJson
      : JSON.stringify(seo.customSchemaJson)
    : ''

  return {
    focusKeyword: seo.focusKeyword || '',
    secondaryKeywords: seo.secondaryKeywords || '',
    searchIntent: seo.searchIntent || 'informational',
    h1Heading: seo.h1Heading || '',
    seoTitle: seo.seoTitle || entry?.seoTitle || fallbackTitle,
    seoDescription: seo.seoDescription || entry?.seoDescription || fallbackDescription,
    canonicalUrl: seo.canonicalUrl || '',
    ogTitle: seo.ogTitle || seo.seoTitle || entry?.seoTitle || fallbackTitle,
    ogDescription: seo.ogDescription || seo.seoDescription || entry?.seoDescription || fallbackDescription,
    ogImage: resolveMediaUrl(seo.ogImage, fallbackImage),
    twitterCard: (seo.twitterCard === 'summary' ? 'summary' : 'summary_large_image') as 'summary' | 'summary_large_image',
    schemaType: seo.schemaType || defaultSchemaType,
    customSchemaJson,
    noIndex: Boolean(seo.noIndex),
  }
}

function mapService(entry: any, idx = 0): ServiceData {
  const category = entry.category || 'Digital Marketing'
  const image = resolveMediaUrl(
    entry.coverImage,
    pickServiceFallbackImage(entry.fallbackImageUrl, category)
  )
  const seo = mapSeoFields(entry, entry.title, entry.shortDesc || '', image, 'Service')
  return {
    id: entry.documentId || String(entry.id || idx),
    slug: entry.slug,
    title: entry.title,
    shortDesc: entry.shortDesc || '',
    content: entry.content || '',
    icon: 'Sparkles',
    metricsBadge: entry.metricsBadge || '+300%',
    featuresJson: JSON.stringify(Array.isArray(entry.features) ? entry.features : []),
    order: typeof entry.order === 'number' ? entry.order : idx + 1,
    published: true,
    ...seo,
    seoScore: 92,
    category,
    image,
  }
}

export async function fetchServicesList(): Promise<ServiceData[]> {
  const rawList = await fetchStrapi<any[]>('/services', {
    populate: 'coverImage,seo.ogImage',
    sort: 'order:asc',
  })
  if (!Array.isArray(rawList) || rawList.length === 0) {
    return store.services.filter((s) => s.published)
  }

  return rawList.map(mapService)
}

export async function fetchServiceBySlug(slug: string): Promise<ServiceData | null> {
  const rawList = await fetchStrapi<any[]>('/services', {
    'filters[slug][$eq]': slug,
    populate: 'coverImage,seo.ogImage',
  })
  if (Array.isArray(rawList) && rawList.length > 0) {
    return mapService(rawList[0])
  }
  return store.services.find((s) => s.slug === slug && s.published) || null
}

function mapCaseStudy(entry: any, idx = 0): CaseStudyData {
  const image = resolveMediaUrl(entry.coverImage, '/images/hero-studio.jpg')
  const seo = mapSeoFields(entry, entry.title, entry.summary || '', image, 'CaseStudy')
  return {
    id: entry.documentId || String(entry.id || idx),
    slug: entry.slug,
    title: entry.title,
    clientName: entry.clientName || 'Enterprise Partner',
    year: entry.year || '2026',
    category: entry.category || 'Digital Marketing',
    summary: entry.summary || '',
    challenge: entry.challenge || '',
    solution: entry.solution || '',
    resultsJson:
      typeof entry.results === 'string'
        ? entry.results
        : JSON.stringify(Array.isArray(entry.results) ? entry.results : []),
    coverStyle: entry.coverStyle || 'dark-lime',
    featured: entry.featured ?? true,
    published: true,
    ...seo,
    seoScore: 94,
    createdAt: entry.createdAt ? new Date(entry.createdAt) : new Date(),
  }
}

export async function fetchCaseStudies(): Promise<CaseStudyData[]> {
  const rawList = await fetchStrapi<any[]>('/case-studies', {
    populate: 'coverImage,seo.ogImage',
    sort: 'order:asc',
  })
  if (!Array.isArray(rawList) || rawList.length === 0) {
    return store.caseStudies.filter((c) => c.published)
  }
  return rawList.map(mapCaseStudy)
}

export async function fetchCaseStudyBySlug(slug: string): Promise<CaseStudyData | null> {
  const rawList = await fetchStrapi<any[]>('/case-studies', {
    'filters[slug][$eq]': slug,
    populate: 'coverImage,seo.ogImage',
  })
  if (Array.isArray(rawList) && rawList.length > 0) {
    return mapCaseStudy(rawList[0])
  }
  return store.caseStudies.find((c) => c.slug === slug) || null
}

function mapBlogPost(entry: any, idx = 0): BlogPostData {
  const image = resolveMediaUrl(entry.coverImage, '/images/hero-studio.jpg')
  const seo = mapSeoFields(entry, entry.title, entry.excerpt || '', image, 'Article')
  return {
    id: entry.documentId || String(entry.id || idx),
    slug: entry.slug,
    title: entry.title,
    excerpt: entry.excerpt || '',
    content: entry.content || '',
    category: entry.category || 'SEO & Organic Growth',
    authorName: entry.authorName || 'Alex Rivera',
    readTime: entry.readTime || '6 min read',
    published: true,
    ...seo,
    seoScore: 95,
    createdAt: entry.createdAt ? new Date(entry.createdAt) : new Date(),
    updatedAt: entry.updatedAt ? new Date(entry.updatedAt) : new Date(),
  }
}

export async function fetchBlogPosts(): Promise<BlogPostData[]> {
  const rawList = await fetchStrapi<any[]>('/blog-posts', {
    populate: 'coverImage,seo.ogImage',
    sort: 'createdAt:desc',
  })
  if (!Array.isArray(rawList) || rawList.length === 0) {
    return store.blogPosts.filter((p) => p.published)
  }
  return rawList.map(mapBlogPost)
}

export async function fetchBlogPostBySlug(slug: string): Promise<BlogPostData | null> {
  const rawList = await fetchStrapi<any[]>('/blog-posts', {
    'filters[slug][$eq]': slug,
    populate: 'coverImage,seo.ogImage',
  })
  if (Array.isArray(rawList) && rawList.length > 0) {
    return mapBlogPost(rawList[0])
  }
  return store.blogPosts.find((p) => p.slug === slug) || null
}

export interface PricingPlanEntry {
  name: string
  monthlyPrice: number
  description: string
  badge: string
  highlighted: boolean
  features: string[]
  ctaText: string
}

export const FALLBACK_PRICING_PLANS: PricingPlanEntry[] = [
  {
    name: 'Growth Starter',
    monthlyPrice: 1950,
    description: 'Ideal for early-stage companies seeking rapid market traction and organic visibility.',
    badge: 'Fast Traction',
    highlighted: false,
    features: [
      'Full Technical & On-Page SEO Architecture',
      '2 High-Impact Bento Landing Pages / Quarter',
      'Google Ads & Paid Search Management ($10k Ad Spend)',
      'Bi-Weekly Strategy & KPI Velocity Calls',
      'Connected GA4 & Search Console Custom Dashboards',
      '4 Technical Editorial Authority Articles / Month',
    ],
    ctaText: 'Start Growth Engine',
  },
  {
    name: 'Scale Engine',
    monthlyPrice: 3900,
    description: 'Our flagship full-funnel growth partnership engineered for high-growth tech and service leaders.',
    badge: 'Most Popular',
    highlighted: true,
    features: [
      'Comprehensive Multi-Channel Growth (SEO + Paid + CRO)',
      'Continuous Multivariate A/B Testing & Micro-Funnels',
      'Omnichannel Paid Scaling (Google Ads, Meta CAPI, LinkedIn)',
      'Dedicated Senior Growth Pod (Strategist, Designer, Engineer)',
      'Weekly Performance & Pipeline Attribution Reviews',
      '8 Authority Content Pieces + AI Overview Optimization',
      'Dynamic Email Signature Marketing Automation',
      'Priority Slack Channel & 2-Hour Response SLA',
    ],
    ctaText: 'Claim Scale Engine',
  },
  {
    name: 'Enterprise Dedicated',
    monthlyPrice: 7500,
    description: 'Dedicated bespoke marketing and engineering pod with custom attribution modeling.',
    badge: 'Enterprise Dominance',
    highlighted: false,
    features: [
      'Full-Stack Growth Engineering & Design Team',
      'Custom Server-Side Attribution & First-Party Data Pipeline',
      'Unlimited Landing Page & Conversion Design Sprints',
      'Enterprise Knowledge Graph & LLM Citation Dominance',
      'High-Velocity Paid Creative Testing (20+ Creatives / Month)',
      'Custom Executive Ghostwriting & Thought Leadership',
      'Quarterly On-Site Growth Sprints & Board Reporting',
      'Dedicated VP-Level Growth Lead & Guaranteed SLAs',
    ],
    ctaText: 'Schedule Enterprise Review',
  },
]

export async function fetchPricingPlans(): Promise<PricingPlanEntry[]> {
  const rawList = await fetchStrapi<any[]>('/pricing-plans', {
    sort: 'order:asc',
  })
  if (!Array.isArray(rawList) || rawList.length === 0) {
    return FALLBACK_PRICING_PLANS
  }
  return rawList.map((entry) => ({
    name: entry.name,
    monthlyPrice: Number(entry.monthlyPrice) || 1950,
    description: entry.description || '',
    badge: entry.badge || '',
    highlighted: Boolean(entry.highlighted),
    features: Array.isArray(entry.features) ? entry.features : [],
    ctaText: entry.ctaText || 'Start Growth Engine',
  }))
}

export interface TestimonialEntry {
  client: string
  role: string
  quote: string
  rating: number
}

export const FALLBACK_TESTIMONIALS: TestimonialEntry[] = [
  {
    client: 'Wave AI Corporation',
    role: 'VP of Growth & Revenue',
    quote:
      'KPI Kraft rebuilt our entire digital presence around their 4D formula. Within 90 days we captured #1 Google AI Overview citations and scaled qualified demo bookings by 308%.',
    rating: 5,
  },
  {
    client: 'Kangaroo Care Hospitals',
    role: 'Chief Marketing Officer',
    quote:
      'Their combination of high-craft creative design and algorithmic paid search cut our patient acquisition cost by 42% while doubling monthly appointments across 4 cities.',
    rating: 5,
  },
  {
    client: 'FinFlow Treasury',
    role: 'Co-Founder & CEO',
    quote:
      'Most agencies deliver generic templates. KPI Kraft engineered a programmatic SEO engine and interactive bento architecture that now drives 420,000+ high-intent visits every month.',
    rating: 5,
  },
  {
    client: 'Lancer Marketplace',
    role: 'Head of Performance',
    quote:
      'From server-side GA4/CAPI attribution to sub-second landing pages, their senior growth pod operates like an elite in-house engineering and media buying team.',
    rating: 5,
  },
]

export async function fetchTestimonials(): Promise<TestimonialEntry[]> {
  const rawList = await fetchStrapi<any[]>('/testimonials', {
    sort: 'order:asc',
  })
  if (!Array.isArray(rawList) || rawList.length === 0) {
    return FALLBACK_TESTIMONIALS
  }
  return rawList.map((entry) => ({
    client: entry.client,
    role: entry.role || '',
    quote: entry.quote,
    rating: Number(entry.rating) || 5,
  }))
}

export async function fetchFaqs(): Promise<FaqItemData[]> {
  const rawList = await fetchStrapi<any[]>('/faq-items', {
    sort: 'order:asc',
  })
  if (!Array.isArray(rawList) || rawList.length === 0) {
    return store.faqs.filter((f) => f.published).sort((a, b) => a.order - b.order)
  }
  return rawList.map((entry, idx) => ({
    id: entry.documentId || `faq-${idx + 1}`,
    question: entry.question,
    answer: entry.answer,
    category: entry.category || 'General',
    order: typeof entry.order === 'number' ? entry.order : idx + 1,
    published: true,
  }))
}

export interface ContactMessageInput {
  name: string
  email: string
  phone?: string
  company?: string
  websiteUrl?: string
  service?: string
  budget?: string
  message?: string
  source?: string
}

/**
 * Sends a visitor form submission to Strapi v5 (`POST /api/contact-messages`).
 * Always wraps payload in `{ data: { ... } }` per Strapi v5 REST convention.
 */
export async function submitContactMessage(payload: ContactMessageInput): Promise<{
  savedToStrapi: boolean
}> {
  try {
    const res = await fetch(`${STRAPI_URL}/api/contact-messages`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ data: payload }),
    })
    return { savedToStrapi: res.ok }
  } catch {
    return { savedToStrapi: false }
  }
}
