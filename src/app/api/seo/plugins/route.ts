import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { revalidatePath } from 'next/cache'

export async function GET() {
  try {
    const plugins = await prisma.seoPlugin.findMany({
      orderBy: { id: 'asc' },
    })
    return NextResponse.json({ plugins })
  } catch {
    return NextResponse.json({ error: 'Failed to fetch plugins' }, { status: 500 })
  }
}

export async function POST(req: Request) {
  try {
    const { pluginId, enabled, connected, configJson } = await req.json()

    const updated = await prisma.seoPlugin.update({
      where: { id: pluginId },
      data: {
        enabled: typeof enabled === 'boolean' ? enabled : undefined,
        connected: typeof connected === 'boolean' ? connected : undefined,
        configJson: configJson || undefined,
        lastSynced: new Date(),
      },
    })

    revalidatePath('/')
    revalidatePath('/admin/seo/plugins')

    return NextResponse.json({ success: true, plugin: updated })
  } catch (e: any) {
    return NextResponse.json({ error: e.message || 'Failed to update plugin' }, { status: 500 })
  }
}
