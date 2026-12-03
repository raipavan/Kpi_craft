import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { revalidatePath } from 'next/cache'

export async function GET(
  req: Request,
  { params }: { params: Promise<{ resource: string }> }
) {
  const { resource } = await params

  try {
    switch (resource) {
      case 'posts':
        const posts = await prisma.blogPost.findMany({ orderBy: { createdAt: 'desc' } })
        return NextResponse.json({ items: posts })
      case 'case-studies':
        const cases = await prisma.caseStudy.findMany({ orderBy: { createdAt: 'desc' } })
        return NextResponse.json({ items: cases })
      case 'services':
        const services = await prisma.service.findMany({ orderBy: { order: 'asc' } })
        return NextResponse.json({ items: services })
      case 'faqs':
        const faqs = await prisma.faqItem.findMany({ orderBy: { order: 'asc' } })
        return NextResponse.json({ items: faqs })
      case 'settings':
        const settings = await prisma.siteSettings.findUnique({ where: { id: 'global' } })
        return NextResponse.json({ settings })
      default:
        return NextResponse.json({ error: 'Unknown resource' }, { status: 404 })
    }
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 })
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
      case 'posts':
        if (data.id) {
          const updated = await prisma.blogPost.update({ where: { id: data.id }, data })
          revalidatePath('/blog')
          revalidatePath(`/blog/${updated.slug}`)
          return NextResponse.json({ item: updated })
        } else {
          const created = await prisma.blogPost.create({ data })
          revalidatePath('/blog')
          return NextResponse.json({ item: created })
        }
      case 'case-studies':
        if (data.id) {
          const updated = await prisma.caseStudy.update({ where: { id: data.id }, data })
          revalidatePath('/case-studies')
          revalidatePath(`/case-studies/${updated.slug}`)
          return NextResponse.json({ item: updated })
        } else {
          const created = await prisma.caseStudy.create({ data })
          revalidatePath('/case-studies')
          return NextResponse.json({ item: created })
        }
      case 'settings':
        const updatedSettings = await prisma.siteSettings.upsert({
          where: { id: 'global' },
          update: data,
          create: { id: 'global', ...data },
        })
        revalidatePath('/')
        return NextResponse.json({ settings: updatedSettings })
      default:
        return NextResponse.json({ error: 'Invalid mutation resource' }, { status: 400 })
    }
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}
