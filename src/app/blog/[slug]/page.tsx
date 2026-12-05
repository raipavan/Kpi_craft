import type { Metadata } from 'next'
import { fetchBlogPostBySlug, fetchRedirectByPath } from '@/lib/strapi'
import { notFound, permanentRedirect } from 'next/navigation'
import { BlogPostDetailView } from '@/components/blog/BlogPostDetailView'
import { buildPageMetadata, buildSchemaJsonLd } from '@/lib/seo/schema'

export const dynamic = 'force-dynamic'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const post = await fetchBlogPostBySlug(slug)
  if (!post) return { title: 'Article not found', robots: { index: false } }

  return buildPageMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${slug}`,
    seoTitle: post.seoTitle,
    seoDescription: post.seoDescription,
    canonicalUrl: post.canonicalUrl,
    focusKeyword: post.focusKeyword,
    secondaryKeywords: post.secondaryKeywords,
    ogTitle: post.ogTitle,
    ogDescription: post.ogDescription,
    ogImage: post.ogImage,
    twitterCard: post.twitterCard,
    noIndex: post.noIndex,
    noFollow: post.noFollow,
    ogType: 'article',
  })
}

export default async function BlogPostDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const post = await fetchBlogPostBySlug(slug)
  if (!post) {
    const redir = await fetchRedirectByPath(`/blog/${slug}`)
    if (redir) permanentRedirect(redir.toPath)
    notFound()
  }

  const jsonLd = buildSchemaJsonLd({
    schemaType: post.schemaType || 'Article',
    customSchemaJson: post.customSchemaJson,
    title: post.seoTitle || post.title,
    description: post.seoDescription || post.excerpt,
    url: post.canonicalUrl || `/blog/${slug}`,
    image: post.ogImage,
    authorName: post.authorName,
    datePublished: post.createdAt,
    dateModified: post.updatedAt,
    keywords: [post.focusKeyword, post.secondaryKeywords].filter(Boolean).join(', '),
  })

  return (
    <>
      {jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      )}
      <BlogPostDetailView slug={slug} initialPost={post} />
    </>
  )
}
