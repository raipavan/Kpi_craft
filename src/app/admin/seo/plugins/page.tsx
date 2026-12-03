'use client'

import { useState, useEffect } from 'react'
import { 
  Puzzle, 
  CheckCircle2, 
  Settings, 
  RefreshCw, 
  Search, 
  Activity, 
  Globe2, 
  ShieldCheck, 
  ArrowUpRight,
  Database,
  ExternalLink
} from 'lucide-react'

interface Plugin {
  id: string
  name: string
  provider: string
  category: string
  description: string
  enabled: boolean
  connected: boolean
  configJson: string
}

export default function SeoPluginsHubPage() {
  const [plugins, setPlugins] = useState<Plugin[]>([])
  const [loading, setLoading] = useState(true)
  const [activeModalPlugin, setActiveModalPlugin] = useState<Plugin | null>(null)
  const [modalConfig, setModalConfig] = useState<any>({})
  const [saveStatus, setSaveStatus] = useState<string>('')

  const fetchPlugins = async () => {
    try {
      const res = await fetch('/api/seo/plugins')
      const data = await res.json()
      if (data.plugins) setPlugins(data.plugins)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchPlugins()
  }, [])

  const handleOpenConfig = (p: Plugin) => {
    setActiveModalPlugin(p)
    try {
      setModalConfig(JSON.parse(p.configJson))
    } catch {
      setModalConfig({})
    }
    setSaveStatus('')
  }

  const handleToggle = async (p: Plugin) => {
    const nextState = !p.connected
    try {
      const res = await fetch('/api/seo/plugins', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          pluginId: p.id,
          enabled: nextState,
          connected: nextState,
        }),
      })
      if (res.ok) {
        fetchPlugins()
      }
    } catch {}
  }

  const handleSaveModal = async () => {
    if (!activeModalPlugin) return
    setSaveStatus('saving')
    try {
      const res = await fetch('/api/seo/plugins', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          pluginId: activeModalPlugin.id,
          enabled: true,
          connected: true,
          configJson: JSON.stringify(modalConfig),
        }),
      })
      if (res.ok) {
        setSaveStatus('saved')
        fetchPlugins()
        setTimeout(() => setActiveModalPlugin(null), 800)
      } else {
        setSaveStatus('error')
      }
    } catch {
      setSaveStatus('error')
    }
  }

  return (
    <div className="space-y-8">
      
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-3xl font-black text-white tracking-tight">SEO Plugins &amp; Integrations Hub</h1>
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-lime-500/20 text-lime-400 border border-lime-500/30">
              CMS Core
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1 max-w-2xl">
            Connect search engine verification tags, live keyword intelligence APIs, instant IndexNow ping protocols, and configure the on-page RankMath/Yoast scoring engine.
          </p>
        </div>
      </div>

      {/* Grid of Plugins */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {plugins.map((plugin) => (
          <div
            key={plugin.id}
            className={`rounded-3xl p-6 sm:p-7 flex flex-col justify-between transition-all border ${
              plugin.connected
                ? 'bg-slate-900/90 border-lime-500/40 shadow-xl shadow-lime-500/5'
                : 'bg-slate-950/60 border-white/5 hover:border-white/15'
            }`}
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  {plugin.provider}
                </span>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1.5 ${
                    plugin.connected
                      ? 'bg-lime-500/10 text-lime-400 border border-lime-500/20'
                      : 'bg-slate-800 text-slate-400'
                  }`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      plugin.connected ? 'bg-lime-400 animate-pulse' : 'bg-slate-500'
                    }`}
                  ></span>
                  {plugin.connected ? 'Connected' : 'Not Connected'}
                </span>
              </div>

              <div>
                <h3 className="text-lg font-bold text-white">{plugin.name}</h3>
                <p className="mt-2 text-xs text-slate-400 leading-relaxed min-h-[48px]">
                  {plugin.description}
                </p>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => handleToggle(plugin)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                  plugin.connected
                    ? 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                    : 'bg-lime-400 text-slate-950 hover:bg-lime-300 font-bold'
                }`}
              >
                {plugin.connected ? 'Disconnect' : 'Connect Plugin'}
              </button>

              <button
                type="button"
                onClick={() => handleOpenConfig(plugin)}
                className="px-3.5 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-white/10 text-xs font-semibold text-white flex items-center gap-1.5 cursor-pointer"
              >
                <Settings className="w-3.5 h-3.5 text-lime-400" />
                <span>Configure</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Modal Drawer for Plugin Configuration */}
      {activeModalPlugin && (
        <div className="fixed inset-0 z-50 bg-[#334155]/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-xl rounded-3xl bg-slate-900 border border-white/10 p-6 sm:p-8 space-y-6 shadow-2xl">
            
            <div className="flex items-center justify-between pb-4 border-b border-slate-800">
              <div>
                <span className="text-[10px] font-mono text-lime-400 uppercase tracking-wider">
                  Plugin Settings
                </span>
                <h3 className="text-xl font-bold text-white mt-0.5">{activeModalPlugin.name}</h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveModalPlugin(null)}
                className="w-8 h-8 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white flex items-center justify-center cursor-pointer"
              >
                ✕
              </button>
            </div>

            {/* Custom fields per plugin */}
            <div className="space-y-4">
              {activeModalPlugin.id === 'google-search-console' && (
                <div className="space-y-3">
                  <label className="text-xs font-semibold text-slate-300">
                    Google Verification Token / HTML Meta Tag
                  </label>
                  <input
                    type="text"
                    value={modalConfig.verificationToken || ''}
                    onChange={(e) => setModalConfig({ ...modalConfig, verificationToken: e.target.value })}
                    placeholder="google-site-verification=xyz123..."
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs focus:outline-none focus:border-lime-400"
                  />
                  <p className="text-[11px] text-slate-500">
                    Automatically injects &lt;meta name="google-site-verification"&gt; into your live public website head.
                  </p>
                </div>
              )}

              {activeModalPlugin.id === 'ga4-gtm-connector' && (
                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-300">GA4 Measurement ID</label>
                    <input
                      type="text"
                      value={modalConfig.ga4MeasurementId || ''}
                      onChange={(e) => setModalConfig({ ...modalConfig, ga4MeasurementId: e.target.value })}
                      placeholder="G-XXXXXXXXXX"
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs focus:outline-none focus:border-lime-400"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-300">Google Tag Manager Container ID</label>
                    <input
                      type="text"
                      value={modalConfig.gtmContainerId || ''}
                      onChange={(e) => setModalConfig({ ...modalConfig, gtmContainerId: e.target.value })}
                      placeholder="GTM-XXXXXXX"
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs focus:outline-none focus:border-lime-400"
                    />
                  </div>
                </div>
              )}

              {activeModalPlugin.id === 'semrush-ahrefs-connector' && (
                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-300">Semrush / Ahrefs API Key</label>
                    <input
                      type="password"
                      value={modalConfig.apiKey || ''}
                      onChange={(e) => setModalConfig({ ...modalConfig, apiKey: e.target.value })}
                      placeholder="Enter API key or use sandbox"
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs focus:outline-none focus:border-lime-400"
                    />
                  </div>
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      id="sandboxCheck"
                      checked={modalConfig.sandboxMode ?? true}
                      onChange={(e) => setModalConfig({ ...modalConfig, sandboxMode: e.target.checked })}
                      className="rounded text-lime-400"
                    />
                    <label htmlFor="sandboxCheck" className="text-xs text-slate-300">
                      Enable Simulated Keyword Data when no paid key is provided
                    </label>
                  </div>
                </div>
              )}

              {activeModalPlugin.id === 'indexnow-instant' && (
                <div className="space-y-3">
                  <label className="text-xs font-semibold text-slate-300">IndexNow API Key</label>
                  <input
                    type="text"
                    value={modalConfig.apiKey || ''}
                    onChange={(e) => setModalConfig({ ...modalConfig, apiKey: e.target.value })}
                    placeholder="32-character hexadecimal key"
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs focus:outline-none focus:border-lime-400"
                  />
                  <p className="text-[11px] text-slate-500">
                    Auto-submits updated URLs to Bing and Yandex on blog publish.
                  </p>
                </div>
              )}

              {/* Default raw JSON config viewer for other plugins */}
              {!['google-search-console', 'ga4-gtm-connector', 'semrush-ahrefs-connector', 'indexnow-instant'].includes(
                activeModalPlugin.id
              ) && (
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-slate-300">Configuration JSON</label>
                  <textarea
                    rows={5}
                    value={typeof modalConfig === 'object' ? JSON.stringify(modalConfig, null, 2) : modalConfig}
                    onChange={(e) => {
                      try {
                        setModalConfig(JSON.parse(e.target.value))
                      } catch {
                        setModalConfig(e.target.value)
                      }
                    }}
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-lime-400 font-mono text-xs focus:outline-none focus:border-lime-400"
                  />
                </div>
              )}
            </div>

            <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
              <span className="text-xs text-slate-400">
                {saveStatus === 'saved' && <span className="text-emerald-400 font-bold">✓ Settings Saved &amp; Synced!</span>}
                {saveStatus === 'saving' && <span>Saving...</span>}
              </span>
              <button
                type="button"
                onClick={handleSaveModal}
                className="px-6 py-2.5 rounded-xl bg-lime-400 hover:bg-lime-300 text-slate-950 font-bold text-xs transition-colors cursor-pointer"
              >
                Save &amp; Sync Plugin
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  )
}
