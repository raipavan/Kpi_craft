import {
  store,
  type ServiceData,
  type CaseStudyData,
  type BlogPostData,
  type FaqItemData,
  type SearchIntent,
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

export function resolveMediaList(mediaList?: StrapiMedia[] | null): string[] {
  if (!Array.isArray(mediaList)) return []
  return mediaList
    .map((m) => resolveMediaUrl(m, ''))
    .filter((url): url is string => Boolean(url))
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
  brandLogo: string
  heroTiles: string[]
  studioPhoto: string
  footerStudioPhoto: string
  organizationSchema?: Record<string, unknown> | null
  socialLinks?: string[]
  seo?: {
    seoTitle?: string
    seoDescription?: string
    canonicalUrl?: string
    focusKeyword?: string
    secondaryKeywords?: string
    ogTitle?: string
    ogDescription?: string
    ogImage?: string
    twitterCard?: 'summary_large_image' | 'summary'
    noIndex?: boolean
    noFollow?: boolean
  }
}

export const FALLBACK_GLOBAL_SETTINGS: GlobalSettingEntry = {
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
  brandLogo: '/images/logo.png',
  heroTiles: [],
  studioPhoto: '/images/hero-studio.jpg',
  footerStudioPhoto: '/images/hero-studio.jpg',
  organizationSchema: null,
  socialLinks: [],
  seo: undefined,
}

export async function fetchGlobalSettings(): Promise<GlobalSettingEntry> {
  const raw = await fetchStrapi<any>('/global-setting', {
    'populate[0]': 'defaultOgImage',
    'populate[1]': 'seo.ogImage',
    'populate[2]': 'brandLogo',
    'populate[3]': 'heroTiles',
    'populate[4]': 'studioPhoto',
    'populate[5]': 'footerStudioPhoto',
  })
  if (!raw) {
    return FALLBACK_GLOBAL_SETTINGS
  }

  const defaultOgImage = resolveMediaUrl(raw.defaultOgImage, store.siteSettings.defaultOgImage)
  const studioPhoto = resolveMediaUrl(raw.studioPhoto, '/images/hero-studio.jpg')
  const footerStudioPhoto = resolveMediaUrl(raw.footerStudioPhoto, studioPhoto)
  const brandLogo = resolveMediaUrl(raw.brandLogo, '/images/logo.png')
  const heroTiles = resolveMediaList(raw.heroTiles)
  const rawSeo = raw.seo && typeof raw.seo === 'object' ? raw.seo : null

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
    defaultOgImage,
    brandLogo,
    heroTiles,
    studioPhoto,
    footerStudioPhoto,
    organizationSchema: raw.organizationSchema && typeof raw.organizationSchema === 'object' ? raw.organizationSchema : null,
    socialLinks: Array.isArray(raw.socialLinks) ? raw.socialLinks : [],
    seo: rawSeo
      ? {
          seoTitle: rawSeo.seoTitle || undefined,
          seoDescription: rawSeo.seoDescription || undefined,
          canonicalUrl: rawSeo.canonicalUrl || undefined,
          focusKeyword: rawSeo.focusKeyword || undefined,
          secondaryKeywords: rawSeo.secondaryKeywords || undefined,
          ogTitle: rawSeo.ogTitle || undefined,
          ogDescription: rawSeo.ogDescription || undefined,
          ogImage: resolveMediaUrl(rawSeo.ogImage, defaultOgImage),
          twitterCard: rawSeo.twitterCard === 'summary' ? 'summary' : 'summary_large_image',
          noIndex: Boolean(rawSeo.noIndex),
          noFollow: Boolean(rawSeo.noFollow),
        }
      : undefined,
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
    noFollow: Boolean(seo.noFollow),
  }
}

function mapService(entry: any, idx = 0): ServiceData {
  const category = entry.category || 'Digital Marketing'
  const uploadedCoverImage = resolveMediaUrl(entry.coverImage, '')
  const image = uploadedCoverImage || pickServiceFallbackImage(entry.fallbackImageUrl, category)
  const galleryImages = resolveMediaList(entry.galleryImages)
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
    uploadedCoverImage,
    galleryImages,
  }
}

export async function fetchServicesList(): Promise<ServiceData[]> {
  const rawList = await fetchStrapi<any[]>('/services', {
    'populate[0]': 'coverImage',
    'populate[1]': 'galleryImages',
    'populate[2]': 'seo.ogImage',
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
    'populate[0]': 'coverImage',
    'populate[1]': 'galleryImages',
    'populate[2]': 'seo.ogImage',
  })
  if (Array.isArray(rawList) && rawList.length > 0) {
    return mapService(rawList[0])
  }
  return store.services.find((s) => s.slug === slug && s.published) || null
}

function mapCaseStudy(entry: any, idx = 0): CaseStudyData {
  const coverImage = resolveMediaUrl(entry.coverImage, '')
  const galleryImages = resolveMediaList(entry.galleryImages)
  const seo = mapSeoFields(entry, entry.title, entry.summary || '', coverImage || '/images/hero-studio.jpg', 'CaseStudy')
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
    coverImage,
    galleryImages,
    ...seo,
    seoScore: 94,
    createdAt: entry.createdAt ? new Date(entry.createdAt) : new Date(),
  }
}

export async function fetchCaseStudies(): Promise<CaseStudyData[]> {
  const rawList = await fetchStrapi<any[]>('/case-studies', {
    'populate[0]': 'coverImage',
    'populate[1]': 'galleryImages',
    'populate[2]': 'seo.ogImage',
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
    'populate[0]': 'coverImage',
    'populate[1]': 'galleryImages',
    'populate[2]': 'seo.ogImage',
  })
  if (Array.isArray(rawList) && rawList.length > 0) {
    return mapCaseStudy(rawList[0])
  }
  return store.caseStudies.find((c) => c.slug === slug) || null
}

function mapBlogPost(entry: any, idx = 0): BlogPostData {
  const coverImage = resolveMediaUrl(entry.coverImage, '')
  const seo = mapSeoFields(entry, entry.title, entry.excerpt || '', coverImage || '/images/hero-studio.jpg', 'Article')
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
    coverImage,
    ...seo,
    seoScore: 95,
    createdAt: entry.createdAt ? new Date(entry.createdAt) : new Date(),
    updatedAt: entry.updatedAt ? new Date(entry.updatedAt) : new Date(),
  }
}

export async function fetchBlogPosts(): Promise<BlogPostData[]> {
  const rawList = await fetchStrapi<any[]>('/blog-posts', {
    'populate[0]': 'coverImage',
    'populate[1]': 'seo.ogImage',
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
    'populate[0]': 'coverImage',
    'populate[1]': 'seo.ogImage',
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

export type PageSeoKey =
  | 'home'
  | 'services'
  | 'case-studies'
  | 'blog'
  | 'pricing'
  | 'contact'
  | 'services-seo'
  | 'services-digital-marketing'
  | 'services-brand-performance'
  | 'services-social-media-marketing'
  | 'services-consulting'

export interface PageSectionItem {
  tag?: string
  title: string
  description?: string
  linkLabel?: string
  linkUrl?: string
}

export interface PageHeroContent {
  eyebrow?: string
  headline?: string
  subheadline?: string
  supportingText?: string
  badgeText?: string
  primaryCtaLabel?: string
  primaryCtaUrl?: string
  secondaryCtaLabel?: string
  secondaryCtaUrl?: string
  heroImage?: string
}

export type PageSectionBlock =
  | {
      __component: 'sections.rich-text'
      id?: number
      sectionKey?: string
      enabled?: boolean
      eyebrow?: string
      heading?: string
      body?: string
      ctaLabel?: string
      ctaUrl?: string
      secondaryCtaLabel?: string
      secondaryCtaUrl?: string
      image?: string
      tone?: 'cream' | 'white' | 'dark'
    }
  | {
      __component: 'sections.feature-grid'
      id?: number
      sectionKey?: string
      enabled?: boolean
      eyebrow?: string
      heading?: string
      subheading?: string
      ctaLabel?: string
      ctaUrl?: string
      items: PageSectionItem[]
      tone?: 'cream' | 'white' | 'dark'
    }
  | {
      __component: 'sections.stats-bar'
      id?: number
      sectionKey?: string
      enabled?: boolean
      eyebrow?: string
      heading?: string
      subheading?: string
      stats: PageSectionItem[]
    }
  | {
      __component: 'sections.cta-banner'
      id?: number
      sectionKey?: string
      enabled?: boolean
      eyebrow?: string
      heading?: string
      description?: string
      primaryCtaLabel?: string
      primaryCtaUrl?: string
      secondaryCtaLabel?: string
      secondaryCtaUrl?: string
      tone?: 'dark' | 'cream' | 'signal'
    }
  | {
      __component: 'sections.audience-spotlight'
      id?: number
      sectionKey?: string
      enabled?: boolean
      audienceLabel?: string
      eyebrow?: string
      heading?: string
      summary?: string
      highlights: PageSectionItem[]
      image?: string
      ctaLabel?: string
      ctaUrl?: string
      tone?: 'cream' | 'white' | 'dark'
    }

export interface PageSeoData {
  pageKey: PageSeoKey
  pageLabel: string
  path: string
  audienceNote?: string
  hero?: PageHeroContent
  sections?: PageSectionBlock[]
  focusKeyword: string
  secondaryKeywords: string
  searchIntent: SearchIntent
  h1Heading: string
  seoTitle: string
  seoDescription: string
  canonicalUrl: string
  ogTitle: string
  ogDescription: string
  ogImage: string
  twitterCard: 'summary_large_image' | 'summary'
  schemaType: string
  customSchemaJson: string
  noIndex: boolean
  noFollow: boolean
}

export const DEFAULT_PAGE_SEOS: Record<PageSeoKey, PageSeoData> = {
  home: {
    pageKey: 'home',
    pageLabel: 'Home Page',
    path: '/',
    focusKeyword: 'digital marketing agency',
    secondaryKeywords: 'technical seo, generative ai seo, geo, cro, paid media, bengaluru',
    searchIntent: 'commercial',
    h1Heading: '',
    seoTitle: 'KPI Kraft | Digital Marketing & Technical AI SEO Agency',
    seoDescription:
      'Scale pipeline with technical & generative AI SEO, conversion-focused Next.js engineering, and algorithmic paid acquisition by KPI Kraft.',
    canonicalUrl: '/',
    ogTitle: 'KPI Kraft | Design. Develop. Dominate the Digital Space.',
    ogDescription:
      'Full-funnel digital marketing, technical AI SEO, and measurable revenue engineering.',
    ogImage: '/images/hero-studio.jpg',
    twitterCard: 'summary_large_image',
    schemaType: 'LocalBusiness',
    customSchemaJson: '',
    noIndex: false,
    noFollow: false,
  },
  services: {
    pageKey: 'services',
    pageLabel: 'Services Hub',
    path: '/services',
    focusKeyword: 'digital marketing services',
    secondaryKeywords: 'seo services, cro agency, paid media management, growth consulting',
    searchIntent: 'commercial',
    h1Heading: '',
    seoTitle: 'Services — five practices, one accountable growth pod',
    seoDescription:
      'SEO, digital marketing, brand performance, social media and consulting — connected into one growth system by KPI Kraft.',
    canonicalUrl: '/services',
    ogTitle: 'KPI Kraft Services — Five Practices, One Accountable Growth Pod',
    ogDescription:
      'Explore SEO, performance media, CRO, social media, and digital consulting.',
    ogImage: '/images/services/seo.jpg',
    twitterCard: 'summary_large_image',
    schemaType: 'Service',
    customSchemaJson: '',
    noIndex: false,
    noFollow: false,
  },
  'case-studies': {
    pageKey: 'case-studies',
    pageLabel: 'Case Studies Index',
    path: '/case-studies',
    focusKeyword: 'digital marketing case studies',
    secondaryKeywords: 'seo results, roas case studies, conversion lift proof',
    searchIntent: 'commercial',
    h1Heading: '',
    seoTitle: 'Case studies — growth proof, measured end to end',
    seoDescription:
      'How KPI Kraft deploys technical AI SEO, high-converting interface redesigns and algorithmic paid acquisition — with acquisition cost, pipeline and revenue deltas attached.',
    canonicalUrl: '/case-studies',
    ogTitle: 'KPI Kraft Case Studies — Growth Proof, Measured End to End',
    ogDescription: 'Audited organic, paid media, and CRO results across fintech, healthcare, and SaaS.',
    ogImage: '/images/services/ai-seo.jpg',
    twitterCard: 'summary_large_image',
    schemaType: 'WebPage',
    customSchemaJson: '',
    noIndex: false,
    noFollow: false,
  },
  blog: {
    pageKey: 'blog',
    pageLabel: 'Blog & Research Journal',
    path: '/blog',
    focusKeyword: 'seo and growth engineering blog',
    secondaryKeywords: 'ai overviews playbook, technical seo notes, paid attribution',
    searchIntent: 'informational',
    h1Heading: '',
    seoTitle: 'SEO & Growth Engineering Playbooks',
    seoDescription:
      'Tactical engineering notes on Google AI Overviews, Generative Engine Optimization, server-side CAPI tracking, and Next.js technical SEO.',
    canonicalUrl: '/blog',
    ogTitle: 'KPI Kraft Journal — Search & Growth Engineering Notes',
    ogDescription: 'Documented frameworks and measurable experiments written by senior strategists.',
    ogImage: '/images/hero-studio.jpg',
    twitterCard: 'summary_large_image',
    schemaType: 'WebPage',
    customSchemaJson: '',
    noIndex: false,
    noFollow: false,
  },
  pricing: {
    pageKey: 'pricing',
    pageLabel: 'Pricing & Retainers',
    path: '/pricing',
    focusKeyword: 'digital marketing retainer pricing',
    secondaryKeywords: 'seo agency pricing, growth pod packages, quarterly retainer',
    searchIntent: 'transactional',
    h1Heading: '',
    seoTitle: 'Transparent Growth Retainer Pricing',
    seoDescription:
      'Flat monthly digital marketing and SEO retainers with dedicated senior growth pods, 30-day flexibility, and 15% quarterly savings.',
    canonicalUrl: '/pricing',
    ogTitle: 'KPI Kraft Pricing — Predictable Retainers for Measurable Revenue',
    ogDescription: 'Compare Growth Starter, Scale Engine, and Enterprise Dedicated retainers.',
    ogImage: '/images/services/web-dev.jpg',
    twitterCard: 'summary_large_image',
    schemaType: 'Service',
    customSchemaJson: '',
    noIndex: false,
    noFollow: false,
  },
  contact: {
    pageKey: 'contact',
    pageLabel: 'Contact & Free Growth Audit',
    path: '/contact',
    focusKeyword: 'free seo and growth audit',
    secondaryKeywords: 'contact kpi kraft, digital marketing audit bengaluru',
    searchIntent: 'transactional',
    h1Heading: '',
    seoTitle: 'Book Your Free 4D Growth & SEO Audit',
    seoDescription:
      'Request a 48-hour video teardown of your Google AI Overview visibility, technical SEO crawl health, ad waste, and funnel conversion gaps.',
    canonicalUrl: '/contact',
    ogTitle: 'Claim Your Free KPI & SEO Audit | KPI Kraft',
    ogDescription: 'Bespoke 48-hour growth audit by a Principal Growth Engineer.',
    ogImage: '/images/hero-studio.jpg',
    twitterCard: 'summary_large_image',
    schemaType: 'LocalBusiness',
    customSchemaJson: '',
    noIndex: false,
    noFollow: false,
  },
  'services-seo': {
    pageKey: 'services-seo',
    pageLabel: 'Practice: SEO',
    path: '/services/seo',
    focusKeyword: 'technical ai seo agency',
    secondaryKeywords: 'generative engine optimization, ecommerce seo, local seo, seo audit',
    searchIntent: 'commercial',
    h1Heading: '',
    seoTitle: 'Technical & Generative AI SEO Practice',
    seoDescription:
      'Dominate traditional search and LLM citations across Google AI Overviews, ChatGPT, and Perplexity with enterprise technical SEO.',
    canonicalUrl: '/services/seo',
    ogTitle: 'Technical & AI Search Practice | KPI Kraft',
    ogDescription: 'Built for blue links and generative AI answers alike.',
    ogImage: '/images/services/seo.jpg',
    twitterCard: 'summary_large_image',
    schemaType: 'Service',
    customSchemaJson: '',
    noIndex: false,
    noFollow: false,
  },
  'services-digital-marketing': {
    pageKey: 'services-digital-marketing',
    pageLabel: 'Practice: Digital Marketing',
    path: '/services/digital-marketing',
    focusKeyword: 'full funnel digital marketing',
    secondaryKeywords: 'cro agency, bento web design, demand generation, b2b marketing',
    searchIntent: 'commercial',
    h1Heading: '',
    seoTitle: 'Digital Marketing & CRO Practice',
    seoDescription:
      'Full-funnel digital marketing connecting paid acquisition, email lifecycle flows, and high-converting bento web engineering.',
    canonicalUrl: '/services/digital-marketing',
    ogTitle: 'Digital Marketing Practice | KPI Kraft',
    ogDescription: 'Full-funnel demand capture, CRO experiments, and pipeline engineering.',
    ogImage: '/images/services/cro.jpg',
    twitterCard: 'summary_large_image',
    schemaType: 'Service',
    customSchemaJson: '',
    noIndex: false,
    noFollow: false,
  },
  'services-brand-performance': {
    pageKey: 'services-brand-performance',
    pageLabel: 'Practice: Brand Performance',
    path: '/services/brand-performance',
    focusKeyword: 'brand performance marketing',
    secondaryKeywords: 'google ads agency, meta capi, youtube ads, linkedin abm',
    searchIntent: 'commercial',
    h1Heading: '',
    seoTitle: 'Brand Performance & ROAS Paid Media Practice',
    seoDescription:
      'Algorithmic bidding, Meta CAPI server-side tracking, and brand authority systems built for repeatable, low-CAC revenue scaling.',
    canonicalUrl: '/services/brand-performance',
    ogTitle: 'Brand Performance Practice | KPI Kraft',
    ogDescription: 'Paid search, CAPI attribution, and brand conversion creative.',
    ogImage: '/images/services/ads.jpg',
    twitterCard: 'summary_large_image',
    schemaType: 'ProfessionalService',
    customSchemaJson: '',
    noIndex: false,
    noFollow: false,
  },
  'services-social-media-marketing': {
    pageKey: 'services-social-media-marketing',
    pageLabel: 'Practice: Social Media Marketing',
    path: '/services/social-media-marketing',
    focusKeyword: 'social media marketing agency',
    secondaryKeywords: 'linkedin marketing, instagram reels growth, youtube video seo',
    searchIntent: 'commercial',
    h1Heading: '',
    seoTitle: 'Social Media & Short-Form Pipeline Practice',
    seoDescription:
      'Turn LinkedIn, Instagram Reels, YouTube, and executive thought leadership into measurable demand and inbound sales conversations.',
    canonicalUrl: '/services/social-media-marketing',
    ogTitle: 'Social Media Marketing Practice | KPI Kraft',
    ogDescription: 'Editorial-grade social distribution built for pipeline attribution.',
    ogImage: '/images/services/social.jpg',
    twitterCard: 'summary_large_image',
    schemaType: 'Service',
    customSchemaJson: '',
    noIndex: false,
    noFollow: false,
  },
  'services-consulting': {
    pageKey: 'services-consulting',
    pageLabel: 'Practice: Consulting',
    path: '/services/consulting',
    focusKeyword: 'digital marketing consulting',
    secondaryKeywords: 'ga4 consulting, attribution advisory, cmo growth strategy',
    searchIntent: 'commercial',
    h1Heading: '',
    seoTitle: 'Digital Marketing & GA4 Attribution Consulting',
    seoDescription:
      'Principal growth advisory, server-side GA4 attribution architecture, ad waste audits, and quarterly board-level roadmaps.',
    canonicalUrl: '/services/consulting',
    ogTitle: 'Growth & Analytics Consulting Practice | KPI Kraft',
    ogDescription: 'Senior advisory for attribution, MarTech, and multi-market expansion.',
    ogImage: '/images/services/web-dev.jpg',
    twitterCard: 'summary_large_image',
    schemaType: 'ProfessionalService',
    customSchemaJson: '',
    noIndex: false,
    noFollow: false,
  },
}

function normalizeSectionItems(raw: unknown): PageSectionItem[] {
  if (!Array.isArray(raw)) return []
  return raw
    .filter((item): item is Record<string, unknown> => Boolean(item && typeof item === 'object'))
    .map((item) => ({
      tag: typeof item.tag === 'string' ? item.tag : undefined,
      title: typeof item.title === 'string' ? item.title : '',
      description: typeof item.description === 'string' ? item.description : undefined,
      linkLabel: typeof item.linkLabel === 'string' ? item.linkLabel : undefined,
      linkUrl: typeof item.linkUrl === 'string' ? item.linkUrl : undefined,
    }))
    .filter((item) => Boolean(item.title || item.description || item.tag))
}

function normalizeHeroContent(raw: any): PageHeroContent | undefined {
  if (!raw || typeof raw !== 'object') return undefined
  const heroImage = resolveMediaUrl(raw.heroImage, '')
  return {
    eyebrow: raw.eyebrow || undefined,
    headline: raw.headline || undefined,
    subheadline: raw.subheadline || undefined,
    supportingText: raw.supportingText || undefined,
    badgeText: raw.badgeText || undefined,
    primaryCtaLabel: raw.primaryCtaLabel || undefined,
    primaryCtaUrl: raw.primaryCtaUrl || undefined,
    secondaryCtaLabel: raw.secondaryCtaLabel || undefined,
    secondaryCtaUrl: raw.secondaryCtaUrl || undefined,
    heroImage: heroImage || undefined,
  }
}

function normalizePageSections(rawSections: unknown): PageSectionBlock[] {
  if (!Array.isArray(rawSections)) return []

  const blocks: PageSectionBlock[] = []
  for (const raw of rawSections) {
    if (!raw || typeof raw !== 'object') continue
    const component = (raw as any).__component
    const base = {
      id: typeof (raw as any).id === 'number' ? (raw as any).id : undefined,
      sectionKey: typeof (raw as any).sectionKey === 'string' ? (raw as any).sectionKey.trim() : undefined,
      enabled: (raw as any).enabled !== false,
    }

    if (component === 'sections.rich-text') {
      blocks.push({
        ...base,
        __component: 'sections.rich-text',
        eyebrow: (raw as any).eyebrow || undefined,
        heading: (raw as any).heading || undefined,
        body: (raw as any).body || undefined,
        ctaLabel: (raw as any).ctaLabel || undefined,
        ctaUrl: (raw as any).ctaUrl || undefined,
        secondaryCtaLabel: (raw as any).secondaryCtaLabel || undefined,
        secondaryCtaUrl: (raw as any).secondaryCtaUrl || undefined,
        image: resolveMediaUrl((raw as any).image, '') || undefined,
        tone: (raw as any).tone || 'cream',
      })
    } else if (component === 'sections.feature-grid') {
      blocks.push({
        ...base,
        __component: 'sections.feature-grid',
        eyebrow: (raw as any).eyebrow || undefined,
        heading: (raw as any).heading || undefined,
        subheading: (raw as any).subheading || undefined,
        ctaLabel: (raw as any).ctaLabel || undefined,
        ctaUrl: (raw as any).ctaUrl || undefined,
        items: normalizeSectionItems((raw as any).items),
        tone: (raw as any).tone || 'cream',
      })
    } else if (component === 'sections.stats-bar') {
      blocks.push({
        ...base,
        __component: 'sections.stats-bar',
        eyebrow: (raw as any).eyebrow || undefined,
        heading: (raw as any).heading || undefined,
        subheading: (raw as any).subheading || undefined,
        stats: normalizeSectionItems((raw as any).stats),
      })
    } else if (component === 'sections.cta-banner') {
      blocks.push({
        ...base,
        __component: 'sections.cta-banner',
        eyebrow: (raw as any).eyebrow || undefined,
        heading: (raw as any).heading || undefined,
        description: (raw as any).description || undefined,
        primaryCtaLabel: (raw as any).primaryCtaLabel || undefined,
        primaryCtaUrl: (raw as any).primaryCtaUrl || undefined,
        secondaryCtaLabel: (raw as any).secondaryCtaLabel || undefined,
        secondaryCtaUrl: (raw as any).secondaryCtaUrl || undefined,
        tone: (raw as any).tone || 'dark',
      })
    } else if (component === 'sections.audience-spotlight') {
      blocks.push({
        ...base,
        __component: 'sections.audience-spotlight',
        audienceLabel: (raw as any).audienceLabel || undefined,
        eyebrow: (raw as any).eyebrow || undefined,
        heading: (raw as any).heading || undefined,
        summary: (raw as any).summary || undefined,
        highlights: normalizeSectionItems((raw as any).highlights),
        image: resolveMediaUrl((raw as any).image, '') || undefined,
        ctaLabel: (raw as any).ctaLabel || undefined,
        ctaUrl: (raw as any).ctaUrl || undefined,
        tone: (raw as any).tone || 'cream',
      })
    }
  }

  return blocks
}

export function findPageSection<T extends PageSectionBlock['__component']>(
  sections: PageSectionBlock[] | undefined,
  key: string,
  component?: T
): Extract<PageSectionBlock, { __component: T }> | undefined {
  if (!Array.isArray(sections)) return undefined
  const found = sections.find(
    (block) =>
      block.sectionKey === key && (!component || block.__component === component)
  )
  return found as Extract<PageSectionBlock, { __component: T }> | undefined
}

export function getCustomPageSections(
  sections: PageSectionBlock[] | undefined,
  reservedKeys: string[] = []
): PageSectionBlock[] {
  if (!Array.isArray(sections)) return []
  const reserved = new Set(reservedKeys)
  return sections.filter((block) => {
    if (block.enabled === false) return false
    if (block.__component === 'sections.audience-spotlight') return true
    if (!block.sectionKey) return true
    return !reserved.has(block.sectionKey)
  })
}

export async function fetchPageSeo(pageKey: PageSeoKey): Promise<PageSeoData> {
  const fallback = DEFAULT_PAGE_SEOS[pageKey]
  const rawList = await fetchStrapi<any[]>('/page-seos', {
    'filters[pageKey][$eq]': pageKey,
    'populate[seo][populate]': 'ogImage',
    'populate[hero][populate]': 'heroImage',
    'populate[sections][on][sections.rich-text][populate]': 'image',
    'populate[sections][on][sections.feature-grid][populate]': 'items',
    'populate[sections][on][sections.stats-bar][populate]': 'stats',
    'populate[sections][on][sections.cta-banner]': 'true',
    'populate[sections][on][sections.audience-spotlight][populate][0]': 'image',
    'populate[sections][on][sections.audience-spotlight][populate][1]': 'highlights',
  })

  if (!Array.isArray(rawList) || rawList.length === 0) {
    return { ...fallback, sections: fallback.sections ?? [] }
  }

  const entry = rawList[0]
  const mapped = mapSeoFields(
    entry,
    fallback.seoTitle,
    fallback.seoDescription,
    fallback.ogImage,
    fallback.schemaType
  )

  return {
    pageKey,
    pageLabel: entry.pageLabel || fallback.pageLabel,
    path: fallback.path,
    audienceNote: entry.audienceNote || undefined,
    hero: normalizeHeroContent(entry.hero),
    sections: normalizePageSections(entry.sections),
    ...mapped,
    canonicalUrl: mapped.canonicalUrl || fallback.canonicalUrl,
  }
}

export async function fetchRedirectByPath(
  fromPath: string
): Promise<{ toPath: string; statusCode: number } | null> {
  const normalized = fromPath.replace(/\/+$/, '') || '/'
  const rawList = await fetchStrapi<any[]>('/redirects', {
    'filters[fromPath][$eq]': normalized,
    'filters[active][$eq]': 'true',
  })
  if (!Array.isArray(rawList) || rawList.length === 0) return null
  const entry = rawList[0]
  if (!entry?.toPath) return null
  return {
    toPath: entry.toPath,
    statusCode: Number(entry.statusCode) || 301,
  }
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
