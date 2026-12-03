export function KineticMarquee() {
  const items = [
    'BRANDING',
    'ADVERTISING',
    'DIGITAL MARKETING',
    'WEB DEVELOPMENT',
    'SOCIAL MEDIA MARKETING',
    'UI/UX DESIGNING',
    'AI & TECHNICAL SEO',
    'PR & AUTHORITY',
    'PERFORMANCE MARKETING',
  ]

  return (
    <div
      id="serviceMarquee"
      className="w-full bg-[#334155] text-white py-3 overflow-hidden border-b border-white/15 select-none"
    >
      <div className="animate-ticker flex items-center gap-8">
        {[...items, ...items, ...items].map((label, idx) => (
          <div key={idx} className="flex items-center gap-8 shrink-0">
            <span className="font-display text-xs sm:text-sm font-black uppercase tracking-[0.22em] text-white hover:text-[#FEDA15] transition-colors">
              {label}
            </span>
            <span className="w-2 h-2 rounded-full bg-[#FEDA15] shadow-[0_0_10px_#FEDA15]"></span>
          </div>
        ))}
      </div>
    </div>
  )
}
