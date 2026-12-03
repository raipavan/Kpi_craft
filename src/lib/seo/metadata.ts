import { prisma } from '@/lib/prisma'

export interface ConnectedScripts {
  googleVerificationToken?: string
  ga4MeasurementId?: string
  gtmContainerId?: string
  indexNowActive?: boolean
}

export async function getConnectedSeoPlugins(): Promise<ConnectedScripts> {
  try {
    const plugins = await prisma.seoPlugin.findMany({
      where: { enabled: true },
    })

    const scripts: ConnectedScripts = {}

    for (const p of plugins) {
      if (p.id === 'google-search-console' && p.connected) {
        try {
          const cfg = JSON.parse(p.configJson)
          if (cfg.verificationToken) {
            scripts.googleVerificationToken = cfg.verificationToken
          }
        } catch {}
      }
      if (p.id === 'ga4-gtm-connector' && p.connected) {
        try {
          const cfg = JSON.parse(p.configJson)
          if (cfg.ga4MeasurementId) scripts.ga4MeasurementId = cfg.ga4MeasurementId
          if (cfg.gtmContainerId) scripts.gtmContainerId = cfg.gtmContainerId
        } catch {}
      }
      if (p.id === 'indexnow-instant' && p.connected) {
        scripts.indexNowActive = true
      }
    }

    return scripts
  } catch {
    return {}
  }
}

export async function getSiteSettings() {
  try {
    const settings = await prisma.siteSettings.findUnique({
      where: { id: 'global' },
    })
    return settings || {
      agencyName: 'KPI Craft',
      tagline: 'Stay ahead of the curve with forward-thinking digital marketing',
      accentTheme: 'lime',
      contactEmail: 'growth@kpicraft.agency',
      contactPhone: '+1 (555) 382-9012',
      address: '750 Battery St, San Francisco, CA & London HQ',
      titleTemplate: '%title% | %sitename%',
      defaultOgImage: '/og-default.png',
      robotsTxt: 'User-agent: *\nAllow: /\nDisallow: /admin',
    }
  } catch {
    return {
      agencyName: 'KPI Craft',
      tagline: 'Stay ahead of the curve with forward-thinking digital marketing',
      accentTheme: 'lime',
      contactEmail: 'growth@kpicraft.agency',
      contactPhone: '+1 (555) 382-9012',
      address: '750 Battery St, San Francisco, CA & London HQ',
      titleTemplate: '%title% | %sitename%',
      defaultOgImage: '/og-default.png',
      robotsTxt: 'User-agent: *\nAllow: /\nDisallow: /admin',
    }
  }
}

export function formatTitle(title: string, sitename: string, template: string = '%title% | %sitename%') {
  if (!title) return sitename
  return template.replace('%title%', title).replace('%sitename%', sitename)
}
