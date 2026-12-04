import { fetchBlogPostBySlug } from '@/lib/strapi'
import { notFound } from 'next/navigation'
import { BlogPostDetailView } from '@/components/blog/BlogPostDetailView'

export const dynamic = 'force-dynamic'

export default async function BlogPostDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const post = await fetchBlogPostBySlug(slug)
  if (!post) notFound()

  return <BlogPostDetailView slug={slug} initialPost={post} />
}
