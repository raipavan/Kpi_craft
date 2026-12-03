import { NextResponse } from 'next/server'

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url)
  const keyword = (searchParams.get('keyword') || '').trim().toLowerCase()

  if (!keyword) {
    return NextResponse.json({ error: 'Keyword required' }, { status: 400 })
  }

  // Generate realistic, consistent keyword intelligence (Semrush / Ahrefs simulated endpoint)
  let hash = 0
  for (let i = 0; i < keyword.length; i++) {
    hash = (hash << 5) - hash + keyword.charCodeAt(i)
    hash |= 0
  }
  const posHash = Math.abs(hash)

  const volume = 800 + (posHash % 42000)
  const kd = 25 + (posHash % 65) // Keyword difficulty 25 - 90%
  const cpc = (1.5 + (posHash % 180) / 10).toFixed(2)
  const intent = kd > 65 ? 'Commercial' : kd > 45 ? 'Informational' : 'Transactional'

  return NextResponse.json({
    keyword,
    volume,
    kd,
    cpc: `$${cpc}`,
    intent,
    country: 'United States',
    serpFeatures: ['AI Overview', 'People Also Ask', 'Site Links'],
    suggestions: [
      `${keyword} guide 2026`,
      `best ${keyword} agency`,
      `how to optimize ${keyword}`,
      `${keyword} roi case study`,
    ],
  })
}
