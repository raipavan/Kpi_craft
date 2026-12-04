import type { Metadata } from 'next'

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

  return {
    title,
    description,
    keywords: keywords || undefined,
    alternates: {
      canonical: input.canonicalUrl || input.path,
    },
    robots: input.noIndex ? { index: false, follow: false } : undefined,
    openGraph: {
      title: input.ogTitle || rawTitle,
      description: input.ogDescription || description,
      type: input.ogType || 'website',
      url: input.canonicalUrl || input.path,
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
      url: input.url,
      image: input.image ? [input.image] : undefined,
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
      },
    }
  }

  if (type === 'Service' || type === 'ProfessionalService') {
    return {
      '@context': 'https://schema.org',
      '@type': type,
      name: input.title,
      description: input.description,
      url: input.url,
      image: input.image || undefined,
      provider: {
        '@type': 'Organization',
        name: agency,
      },
    }
  }

  if (type === 'CaseStudy') {
    return {
      '@context': 'https://schema.org',
      '@type': 'CreativeWork',
      additionalType: 'CaseStudy',
      name: input.title,
      description: input.description,
      url: input.url,
      image: input.image || undefined,
      creator: {
        '@type': 'Organization',
        name: agency,
      },
      datePublished: toIso(input.datePublished),
    }
  }

  return {
    '@context': 'https://schema.org',
    '@type': type,
    name: input.title,
    description: input.description,
    url: input.url,
    image: input.image || undefined,
  }
}
