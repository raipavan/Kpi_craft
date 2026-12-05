import type { Metadata } from 'next'

const BASE_URL = (process.env.NEXT_PUBLIC_APP_URL || 'https://kpikraft.com').replace(/\/$/, '')

function toAbsoluteUrl(value?: string): string | undefined {
  if (!value) return undefined
  if (value.startsWith('http://') || value.startsWith('https://')) return value
  return `${BASE_URL}${value.startsWith('/') ? value : `/${value}`}`
}

export interface SeoMetadataInput {
  title: string
  description: string
  path: string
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
  ogType?: 'website' | 'article'
  agencyName?: string
}

/**
 * Builds Next.js Metadata from Strapi `shared.seo` fields with clean fallbacks.
 */
export function buildPageMetadata(input: SeoMetadataInput): Metadata {
  const agencyName = input.agencyName || 'KPI Kraft'
  const brandSuffix = `| ${agencyName}`
  const rawTitle = input.seoTitle || input.title
  const title = rawTitle.endsWith(brandSuffix)
    ? rawTitle.slice(0, -brandSuffix.length).trim()
    : rawTitle

  const description = input.seoDescription || input.description
  const keywords = [input.focusKeyword, input.secondaryKeywords]
    .filter(Boolean)
    .join(', ')

  const ogImage = input.ogImage || '/images/hero-studio.jpg'
  const canonical = input.canonicalUrl || input.path

  return {
    title,
    description,
    keywords: keywords || undefined,
    alternates: {
      canonical,
    },
    robots:
      input.noIndex || input.noFollow
        ? { index: !input.noIndex, follow: !input.noFollow }
        : undefined,
    openGraph: {
      title: input.ogTitle || rawTitle,
      description: input.ogDescription || description,
      type: input.ogType || 'website',
      url: canonical,
      images: ogImage ? [{ url: ogImage }] : undefined,
    },
    twitter: {
      card: input.twitterCard || 'summary_large_image',
      title: input.ogTitle || rawTitle,
      description: input.ogDescription || description,
      images: ogImage ? [ogImage] : undefined,
    },
  }
}

export interface JsonLdInput {
  schemaType?: string
  customSchemaJson?: string
  title: string
  description: string
  url: string
  image?: string
  authorName?: string
  datePublished?: Date | string
  dateModified?: Date | string
  keywords?: string
  agencyName?: string
  faqs?: Array<{ question: string; answer: string }>
  email?: string
  phone?: string
  address?: string
  socialLinks?: string[]
}

/**
 * Generates a JSON-LD object for the requested schemaType (or parses customSchemaJson).
 * Returns null when `schemaType === 'None'`.
 */
export function buildSchemaJsonLd(input: JsonLdInput): Record<string, unknown> | null {
  if (input.schemaType === 'None') return null

  if (input.customSchemaJson) {
    try {
      const parsed =
        typeof input.customSchemaJson === 'string'
          ? JSON.parse(input.customSchemaJson)
          : input.customSchemaJson
      if (parsed && typeof parsed === 'object') return parsed
    } catch {
      // Fall back to generated schema if custom JSON is invalid
    }
  }

  const type = input.schemaType || 'WebPage'
  const agency = input.agencyName || 'KPI Kraft'
  const absoluteUrl = toAbsoluteUrl(input.url) || BASE_URL
  const absoluteImage = toAbsoluteUrl(input.image || '/images/hero-studio.jpg')

  const toIso = (v?: Date | string) => {
    if (!v) return undefined
    const d = v instanceof Date ? v : new Date(v)
    return Number.isNaN(d.getTime()) ? undefined : d.toISOString()
  }

  if (type === 'Article' || type === 'BlogPosting' || type === 'NewsArticle') {
    return {
      '@context': 'https://schema.org',
      '@type': type,
      headline: input.title,
      description: input.description,
      url: absoluteUrl,
      image: absoluteImage ? [absoluteImage] : undefined,
      keywords: input.keywords || undefined,
      datePublished: toIso(input.datePublished),
      dateModified: toIso(input.dateModified) || toIso(input.datePublished),
      author: {
        '@type': 'Person',
        name: input.authorName || agency,
      },
      publisher: {
        '@type': 'Organization',
        name: agency,
        url: BASE_URL,
      },
    }
  }

  if (type === 'Service' || type === 'ProfessionalService') {
    return {
      '@context': 'https://schema.org',
      '@type': type,
      name: input.title,
      description: input.description,
      url: absoluteUrl,
      image: absoluteImage,
      provider: {
        '@type': 'Organization',
        name: agency,
        url: BASE_URL,
      },
    }
  }

  if (type === 'LocalBusiness' || type === 'Organization') {
    return {
      '@context': 'https://schema.org',
      '@type': type,
      name: agency,
      description: input.description,
      url: absoluteUrl,
      image: absoluteImage,
      email: input.email || 'info@kpikraft.com',
      telephone: input.phone || undefined,
      sameAs: input.socialLinks && input.socialLinks.length > 0 ? input.socialLinks : undefined,
      address: {
        '@type': 'PostalAddress',
        streetAddress: input.address || '8th main, 13 th A Cross, Judical Layout, GKVK Post',
        addressLocality: 'Bengaluru',
        postalCode: '560065',
        addressCountry: 'IN',
      },
    }
  }

  if (type === 'FAQPage' && Array.isArray(input.faqs) && input.faqs.length > 0) {
    return {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      name: input.title,
      description: input.description,
      url: absoluteUrl,
      mainEntity: input.faqs.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer,
        },
      })),
    }
  }

  if (type === 'CaseStudy') {
    return {
      '@context': 'https://schema.org',
      '@type': 'CreativeWork',
      additionalType: 'CaseStudy',
      name: input.title,
      description: input.description,
      url: absoluteUrl,
      image: absoluteImage,
      creator: {
        '@type': 'Organization',
        name: agency,
        url: BASE_URL,
      },
      datePublished: toIso(input.datePublished),
    }
  }

  return {
    '@context': 'https://schema.org',
    '@type': type,
    name: input.title,
    description: input.description,
    url: absoluteUrl,
    image: absoluteImage,
  }
}
