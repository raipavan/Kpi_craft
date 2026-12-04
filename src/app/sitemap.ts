import { MetadataRoute } from 'next'
import { fetchBlogPosts, fetchCaseStudies, fetchServicesList } from '@/lib/strapi'
import { isPracticeHub, practiceGroups, serviceHref } from '@/lib/services'

export const dynamic = 'force-dynamic'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://kpikraft.com'

  const [posts, services, caseStudies] = await Promise.all([
    fetchBlogPosts(),
    fetchServicesList(),
    fetchCaseStudies(),
  ])

  const staticRoutes = ['', '/services', '/case-studies', '/pricing', '/blog', '/contact'].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'daily' as const,
    priority: route === '' ? 1.0 : 0.8,
  }))

  const postRoutes = posts
    .filter((p) => !p.noIndex)
    .map((p) => ({
      url: `${baseUrl}/blog/${p.slug}`,
      lastModified: p.updatedAt || p.createdAt,
      changeFrequency: 'weekly' as const,
      priority: 0.7,
    }))

  const serviceRoutes = services
    .filter((s) => !isPracticeHub(s))
    .map((s) => ({
      url: `${baseUrl}${serviceHref(s)}`,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    }))

  const practiceRoutes = practiceGroups().map((group) => ({
    url: `${baseUrl}${group.href}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.9,
  }))

  const caseRoutes = caseStudies
    .filter((c) => !c.noIndex)
    .map((c) => ({
      url: `${baseUrl}/case-studies/${c.slug}`,
      lastModified: c.createdAt,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    }))

  return [...staticRoutes, ...practiceRoutes, ...serviceRoutes, ...postRoutes, ...caseRoutes]
}
