import { store } from '@/lib/data'
import { notFound } from 'next/navigation'
import { BlogPostDetailView } from '@/components/blog/BlogPostDetailView'

export function generateStaticParams() {
  return store.blogPosts.map((p) => ({ slug: p.slug }))
}

export default async function BlogPostDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const post = store.blogPosts.find((p) => p.slug === slug)
  if (!post) notFound()

  return <BlogPostDetailView slug={slug} initialPost={post} />
}
