import { MetadataRoute } from 'next'
import { store } from '@/lib/data'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'

  const posts = store.blogPosts.filter((p) => p.published && !p.noIndex)
  const services = store.services.filter((s) => s.published)
  const caseStudies = store.caseStudies.filter((c) => c.published && !c.noIndex)

  const staticRoutes = ['', '/services', '/case-studies', '/pricing', '/blog', '/contact'].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'daily' as const,
    priority: route === '' ? 1.0 : 0.8,
  }))

  const postRoutes = posts.map((p) => ({
    url: `${baseUrl}/blog/${p.slug}`,
    lastModified: p.updatedAt || p.createdAt,
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  }))

  const serviceRoutes = services.map((s) => ({
    url: `${baseUrl}/services#${s.slug}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }))

  const caseRoutes = caseStudies.map((c) => ({
    url: `${baseUrl}/case-studies/${c.slug}`,
    lastModified: c.createdAt,
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }))

  return [...staticRoutes, ...postRoutes, ...serviceRoutes, ...caseRoutes]
}
