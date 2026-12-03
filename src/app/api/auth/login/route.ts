import { NextResponse } from 'next/server'
import { createAdminSession } from '@/lib/auth'

export async function POST(req: Request) {
  try {
    const { email, password } = await req.json()

    const adminEmail = process.env.ADMIN_EMAIL || 'admin@kpicraft.agency'
    const adminPass = process.env.ADMIN_PASSWORD || 'kpicraft2026'

    if (email === adminEmail && password === adminPass) {
      await createAdminSession(email)
      return NextResponse.json({ success: true })
    }

    return NextResponse.json({ error: 'Invalid admin credentials' }, { status: 401 })
  } catch {
    return NextResponse.json({ error: 'Authentication failed' }, { status: 500 })
  }
}
