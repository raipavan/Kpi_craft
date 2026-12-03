import { NextResponse } from 'next/server'
import { store } from '@/lib/data'
import { revalidatePath } from 'next/cache'

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ resource: string }> }
) {
  const { resource } = await params

  switch (resource) {
    case 'posts':
      return NextResponse.json({ items: store.blogPosts })
    case 'case-studies':
      return NextResponse.json({ items: store.caseStudies })
    case 'services':
      return NextResponse.json({ items: store.services })
    case 'faqs':
      return NextResponse.json({ items: store.faqs })
    case 'settings':
      return NextResponse.json({ settings: store.siteSettings })
    default:
      return NextResponse.json({ error: 'Unknown resource' }, { status: 404 })
  }
}

export async function POST(
  req: Request,
  { params }: { params: Promise<{ resource: string }> }
) {
  const { resource } = await params

  try {
    const data = await req.json()

    switch (resource) {
      case 'posts': {
        if (data.id) {
          const idx = store.blogPosts.findIndex((p) => p.id === data.id)
          if (idx >= 0) {
            store.blogPosts[idx] = { ...store.blogPosts[idx], ...data, updatedAt: new Date() }
            revalidatePath('/blog')
            revalidatePath(`/blog/${store.blogPosts[idx].slug}`)
            return NextResponse.json({ item: store.blogPosts[idx] })
          }
        }
        const created = {
          id: `post-${Date.now()}`,
          published: true,
          noIndex: false,
          schemaType: 'Article',
          customSchemaJson: '',
          seoScore: 90,
          createdAt: new Date(),
          updatedAt: new Date(),
          ...data,
        }
        store.blogPosts.unshift(created)
        revalidatePath('/blog')
        return NextResponse.json({ item: created })
      }
      case 'case-studies': {
        if (data.id) {
          const idx = store.caseStudies.findIndex((c) => c.id === data.id)
          if (idx >= 0) {
            store.caseStudies[idx] = { ...store.caseStudies[idx], ...data }
            revalidatePath('/case-studies')
            revalidatePath(`/case-studies/${store.caseStudies[idx].slug}`)
            return NextResponse.json({ item: store.caseStudies[idx] })
          }
        }
        const created = {
          id: `cs-${Date.now()}`,
          published: true,
          featured: true,
          noIndex: false,
          seoScore: 90,
          createdAt: new Date(),
          ...data,
        }
        store.caseStudies.unshift(created)
        revalidatePath('/case-studies')
        return NextResponse.json({ item: created })
      }
      case 'settings': {
        store.siteSettings = { ...store.siteSettings, ...data, updatedAt: new Date() }
        revalidatePath('/')
        return NextResponse.json({ settings: store.siteSettings })
      }
      default:
        return NextResponse.json({ error: 'Invalid mutation resource' }, { status: 400 })
    }
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}
