import { prisma } from '@/lib/prisma'
import { Users, Mail, Phone, Globe, Calendar } from 'lucide-react'

export const dynamic = 'force-dynamic'

export default async function AdminLeadsPage() {
  const leads = await prisma.lead.findMany({
    orderBy: { createdAt: 'desc' },
  })

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-black text-white tracking-tight">Audit Inquiries &amp; Leads</h1>
        <p className="text-xs text-slate-400 mt-1">
          Inbound leads captured from the free SEO audit form and contact page.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {leads.map((l) => (
          <div
            key={l.id}
            className="rounded-3xl glass-panel p-6 border border-white/10 flex flex-col justify-between space-y-4"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-lime-500/10 text-lime-400 border border-lime-500/20">
                  {l.status}
                </span>
                <span className="text-slate-500 text-[10px]">
                  {new Date(l.createdAt).toLocaleDateString()}
                </span>
              </div>

              <div>
                <h3 className="text-lg font-bold text-white">{l.name}</h3>
                <div className="text-xs text-slate-400 font-medium">{l.company || 'Individual Client'}</div>
              </div>

              <div className="space-y-1.5 text-xs text-slate-300 pt-2 border-t border-slate-800">
                <div className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-slate-500" />
                  <a href={`mailto:${l.email}`} className="hover:text-lime-400">{l.email}</a>
                </div>
                <div className="flex items-center gap-2">
                  <Globe className="w-3.5 h-3.5 text-slate-500" />
                  <a href={l.websiteUrl} target="_blank" rel="noreferrer" className="text-lime-400 font-mono text-[11px] hover:underline">
                    {l.websiteUrl}
                  </a>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-slate-950 border border-white/5 space-y-1">
                <div className="text-[10px] font-semibold uppercase text-slate-500">Service &amp; Budget</div>
                <div className="text-xs text-white font-medium">{l.service}</div>
                <div className="text-[11px] text-lime-400">{l.budget || 'Standard Retainer'}</div>
              </div>

              {l.message && (
                <p className="text-xs text-slate-400 leading-relaxed italic bg-slate-900/50 p-3 rounded-xl">
                  "{l.message}"
                </p>
              )}
            </div>

            <div className="pt-2">
              <a
                href={`mailto:${l.email}?subject=KPI Craft Audit Teardown for ${l.company || l.name}`}
                className="w-full inline-flex items-center justify-center py-2.5 rounded-xl bg-lime-400 hover:bg-lime-300 text-slate-950 font-bold text-xs transition-colors"
              >
                Send Audit Reply
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
