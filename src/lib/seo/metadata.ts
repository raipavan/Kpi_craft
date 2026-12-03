import { store } from '@/lib/data'

export interface ConnectedScripts {
  googleVerificationToken?: string
  ga4MeasurementId?: string
  gtmContainerId?: string
  indexNowActive?: boolean
}

export async function getConnectedSeoPlugins(): Promise<ConnectedScripts> {
  const plugins = store.seoPlugins.filter((p) => p.enabled)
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
}

export async function getSiteSettings() {
  return store.siteSettings
}

export function formatTitle(title: string, sitename: string, template: string = '%title% | %sitename%') {
  if (!title) return sitename
  return template.replace('%title%', title).replace('%sitename%', sitename)
}
