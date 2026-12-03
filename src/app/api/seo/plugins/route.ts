import { NextResponse } from 'next/server'
import { store } from '@/lib/data'
import { revalidatePath } from 'next/cache'

export async function GET() {
  return NextResponse.json({ plugins: store.seoPlugins })
}

export async function POST(req: Request) {
  try {
    const { pluginId, enabled, connected, configJson } = await req.json()
    const idx = store.seoPlugins.findIndex((p) => p.id === pluginId)
    if (idx < 0) {
      return NextResponse.json({ error: 'Plugin not found' }, { status: 404 })
    }

    store.seoPlugins[idx] = {
      ...store.seoPlugins[idx],
      enabled: typeof enabled === 'boolean' ? enabled : store.seoPlugins[idx].enabled,
      connected: typeof connected === 'boolean' ? connected : store.seoPlugins[idx].connected,
      configJson: configJson || store.seoPlugins[idx].configJson,
      lastSynced: new Date(),
      updatedAt: new Date(),
    }

    revalidatePath('/')
    revalidatePath('/admin/seo/plugins')

    return NextResponse.json({ success: true, plugin: store.seoPlugins[idx] })
  } catch (e: any) {
    return NextResponse.json({ error: e.message || 'Failed to update plugin' }, { status: 500 })
  }
}
