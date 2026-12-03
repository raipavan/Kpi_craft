import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const { name, email, company, websiteUrl, service, budget, message } = body

    if (!name || !email || !websiteUrl) {
      return NextResponse.json({ error: 'Name, email and website URL are required' }, { status: 400 })
    }

    const lead = await prisma.lead.create({
      data: {
        name,
        email,
        company: company || '',
        websiteUrl,
        service: service || 'Technical & Generative AI SEO',
        budget: budget || '',
        message: message || '',
        status: 'NEW',
      },
    })

    return NextResponse.json({ success: true, lead })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to record lead' }, { status: 500 })
  }
}

export async function GET() {
  try {
    const leads = await prisma.lead.findMany({
      orderBy: { createdAt: 'desc' },
    })
    return NextResponse.json({ leads })
  } catch {
    return NextResponse.json({ error: 'Failed to fetch leads' }, { status: 500 })
  }
}
