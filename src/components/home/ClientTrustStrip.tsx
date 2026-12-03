'use client'

import { Star } from 'lucide-react'
import { fetchGlobalSettings } from '@/lib/strapi'
import { useStrapiData } from '@/lib/useStrapiData'
import { store } from '@/lib/data'

const CLIENT_LOGOS = [
  { name: 'GOLDMAN SACHS', sector: 'Global Finance' },
  { name: 'TITAN WORLD', sector: 'Retail Enterprise' },
  { name: 'KANGAROO CARE', sector: 'Healthcare' },
  { name: 'WAVE AI CORP', sector: 'Generative AI' },
  { name: 'HELIOS LUXE', sector: 'D2C Commerce' },
  { name: 'FINFLOW OS', sector: 'B2B Fintech' },
  { name: 'MAPEI GLOBAL', sector: 'Industrial Tech' },
  { name: 'OVUM HOSPITALS', sector: 'Medical Network' },
]

const MEDIA_MENTIONS = [
  'FORBES',
  'BLOOMBERG',
  'TECHCRUNCH',
  'ECONOMIC TIMES',
  'AHREFS RADAR',
]

const FALLBACK_GLOBAL = {
  agencyName: store.siteSettings.agencyName,
  tagline: store.siteSettings.tagline,
  contactEmail: store.siteSettings.contactEmail,
  contactPhone: store.siteSettings.contactPhone,
  address: store.siteSettings.address,
  whatsappNumber: '919876543210',
  googleRating: '4.9 / 5.0',
  mediaMentions: MEDIA_MENTIONS,
}

export function ClientTrustStrip() {
  const globalInfo = useStrapiData(fetchGlobalSettings, FALLBACK_GLOBAL)

  return (
    <section className="relative w-full py-14 sm:py-20 bg-[#FFFFFF] text-[#334155] border-b border-slate-200 overflow-hidden">
      <div className="w-[95%] max-w-6xl mx-auto space-y-10">
        
        {/* Top Trust Header: Google Reviews & Media Mention Proof */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-slate-200/80">
          
          {/* Google Reviews Badge */}
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-[#F3F4F6] border border-slate-200 flex items-center justify-center font-display font-black text-xl text-[#334155] shadow-sm">
              G
            </div>
            <div>
              <div className="flex items-center gap-1 text-[#FFB800]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
                <span className="font-display font-extrabold text-sm text-[#334155] ml-1">
                  {globalInfo.googleRating}
                </span>
              </div>
              <p className="text-xs text-[#374151] mt-0.5 font-medium">
                Verified Google Business Reviews from 120+ Founders
              </p>
            </div>
          </div>

          {/* Media Publications Mention */}
          <div className="flex flex-col sm:flex-row items-center gap-3 text-center sm:text-right">
            <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
              Published &amp; Featured In:
            </span>
            <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-display font-bold tracking-wider text-[#334155]">
              {globalInfo.mediaMentions.map((media) => (
                <span key={media} className="px-2.5 py-1 rounded bg-[#F3F4F6] border border-slate-200">
                  {media}
                </span>
              ))}
            </div>
          </div>

        </div>

        {/* Client Logos Running Marquee */}
        <div className="space-y-4 text-center overflow-hidden">
          <span className="text-xs font-mono uppercase tracking-[0.22em] text-[#334155] block">
            // OUR CLIENTS &amp; TRANSFORMATIONS
          </span>

          <div className="relative w-full overflow-hidden py-2 select-none">
            <div className="animate-ticker flex items-center gap-4">
              {[...CLIENT_LOGOS, ...CLIENT_LOGOS, ...CLIENT_LOGOS].map((client, idx) => (
                <div
                  key={`${client.name}-${idx}`}
                  className="group px-5 py-3 rounded-xl bg-[#F3F4F6] hover:bg-white border border-slate-200 hover:border-[#FEDA15] transition-all flex flex-col items-center justify-center text-center shadow-xs shrink-0 min-w-[150px]"
                >
                  <span className="font-display font-bold text-xs text-[#334155] leading-tight">
                    {client.name}
                  </span>
                  <span className="text-[9px] font-mono text-slate-400 mt-0.5">
                    {client.sector}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}
