import { NextResponse } from 'next/server'
import { store } from '@/lib/data'

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const { name, email, company, websiteUrl, service, budget, message } = body

    if (!name || !email || !websiteUrl) {
      return NextResponse.json({ error: 'Name, email and website URL are required' }, { status: 400 })
    }

    const lead = {
      id: `lead-${Date.now()}`,
      name,
      email,
      company: company || '',
      websiteUrl,
      service: service || 'Technical & Generative AI SEO',
      budget: budget || '',
      message: message || '',
      status: 'NEW',
      createdAt: new Date(),
    }

    store.leads.unshift(lead)

    return NextResponse.json({ success: true, lead })
  } catch {
    return NextResponse.json({ error: 'Failed to record lead' }, { status: 500 })
  }
}

export async function GET() {
  return NextResponse.json({ leads: store.leads })
}
