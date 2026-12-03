'use client'

import { useState, useEffect } from 'react'
import { Save, CheckCircle2, Palette, Globe, Mail, Phone, MapPin } from 'lucide-react'

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState({
    agencyName: 'KPI Craft',
    tagline: 'Stay ahead of the curve with forward-thinking digital marketing',
    accentTheme: 'lime',
    contactEmail: 'growth@kpicraft.agency',
    contactPhone: '+1 (555) 382-9012',
    address: '750 Battery St, San Francisco, CA & London HQ',
    robotsTxt: 'User-agent: *\nAllow: /\nDisallow: /admin',
  })
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    fetch('/api/cms/settings')
      .then((r) => r.json())
      .then((d) => {
        if (d.settings) setSettings(d.settings)
      })
      .catch(() => {})
  }, [])

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    try {
      const res = await fetch('/api/cms/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(settings),
      })
      if (res.ok) {
        setSaved(true)
        setTimeout(() => setSaved(false), 2500)
      }
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="max-w-4xl space-y-8">
      <div>
        <h1 className="text-3xl font-black text-white tracking-tight">Site &amp; Brand Settings</h1>
        <p className="text-xs text-slate-400 mt-1">
          Configure agency brand identity, live color theme accent, contact channels, and robots.txt rules.
        </p>
      </div>

      {saved && (
        <div className="p-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4" />
          <span>Brand settings updated successfully!</span>
        </div>
      )}

      <form onSubmit={handleSave} className="rounded-3xl glass-panel p-8 border border-white/10 space-y-6">
        
        {/* Accent Theme Switcher */}
        <div className="space-y-3 pb-6 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <Palette className="w-4 h-4 text-lime-400" />
            <label className="text-xs font-bold uppercase tracking-wider text-white">
              Accent Color Palette (Live Theme)
            </label>
          </div>
          <div className="grid grid-cols-3 gap-4">
            <button
              type="button"
              onClick={() => setSettings({ ...settings, accentTheme: 'lime' })}
              className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                settings.accentTheme === 'lime'
                  ? 'bg-lime-500/10 border-lime-400 text-white'
                  : 'bg-slate-950 border-white/5 text-slate-400'
              }`}
            >
              <div className="w-6 h-6 rounded-full bg-lime-400 mb-2"></div>
              <div className="text-xs font-bold">Electric Lime (Boostim)</div>
              <div className="text-[10px] text-slate-400">High contrast tech aesthetic</div>
            </button>

            <button
              type="button"
              onClick={() => setSettings({ ...settings, accentTheme: 'orange' })}
              className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                settings.accentTheme === 'orange'
                  ? 'bg-amber-500/10 border-amber-400 text-white'
                  : 'bg-slate-950 border-white/5 text-slate-400'
              }`}
            >
              <div className="w-6 h-6 rounded-full bg-amber-500 mb-2"></div>
              <div className="text-xs font-bold">Tangerine Orange (Pollinate)</div>
              <div className="text-[10px] text-slate-400">Vibrant performance accent</div>
            </button>

            <button
              type="button"
              onClick={() => setSettings({ ...settings, accentTheme: 'cobalt' })}
              className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                settings.accentTheme === 'cobalt'
                  ? 'bg-blue-500/10 border-blue-400 text-white'
                  : 'bg-slate-950 border-white/5 text-slate-400'
              }`}
            >
              <div className="w-6 h-6 rounded-full bg-blue-500 mb-2"></div>
              <div className="text-xs font-bold">Cobalt Blue (Mänkö)</div>
              <div className="text-[10px] text-slate-400">Editorial agency presence</div>
            </button>
          </div>
        </div>

        {/* Agency Name & Tagline */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-300">Agency Name</label>
            <input
              type="text"
              value={settings.agencyName}
              onChange={(e) => setSettings({ ...settings, agencyName: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs focus:outline-none focus:border-lime-400"
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-300">Contact Email</label>
            <input
              type="email"
              value={settings.contactEmail}
              onChange={(e) => setSettings({ ...settings, contactEmail: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs focus:outline-none focus:border-lime-400"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-slate-300">Tagline &amp; Agency Value Pitch</label>
          <input
            type="text"
            value={settings.tagline}
            onChange={(e) => setSettings({ ...settings, tagline: e.target.value })}
            className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs focus:outline-none focus:border-lime-400"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-300">Phone Number</label>
            <input
              type="text"
              value={settings.contactPhone}
              onChange={(e) => setSettings({ ...settings, contactPhone: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs focus:outline-none focus:border-lime-400"
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-300">Headquarters Address</label>
            <input
              type="text"
              value={settings.address}
              onChange={(e) => setSettings({ ...settings, address: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs focus:outline-none focus:border-lime-400"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-slate-300">Robots.txt Rules</label>
          <textarea
            rows={3}
            value={settings.robotsTxt}
            onChange={(e) => setSettings({ ...settings, robotsTxt: e.target.value })}
            className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-lime-400 font-mono text-xs focus:outline-none focus:border-lime-400"
          />
        </div>

        <div className="pt-4 border-t border-slate-800">
          <button
            type="submit"
            disabled={saving}
            className="px-6 py-3 rounded-xl bg-lime-400 hover:bg-lime-300 text-slate-950 font-bold text-xs flex items-center gap-2 cursor-pointer shadow-md shadow-lime-500/20"
          >
            <Save className="w-4 h-4" />
            <span>{saving ? 'Saving...' : 'Save Global Settings'}</span>
          </button>
        </div>

      </form>
    </div>
  )
}
