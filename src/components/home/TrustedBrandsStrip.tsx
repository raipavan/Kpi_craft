export function TrustedBrandsStrip() {
  const brands = [
    { name: 'STRIPE', style: 'tracking-tight font-extrabold text-lg text-[#334155]' },
    { name: 'AFTERPAY', style: 'tracking-wide font-black text-lg italic text-[#334155]' },
    { name: 'BASECAMP', style: 'font-bold text-lg text-[#334155]' },
    { name: 'HOPIN', style: 'tracking-widest font-bold text-base text-[#334155]' },
    { name: 'SPLUNK>', style: 'font-mono font-bold text-lg text-[#334155]' },
    { name: 'ATTENTIVE', style: 'font-semibold tracking-tight text-lg text-[#334155]' },
  ]

  return (
    <section className="w-full py-8 border-y border-slate-200 bg-[#F3F4F6]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-xs font-bold uppercase tracking-widest text-[#374151] mb-5">
          Trusted by 80+ Fast-Growing Tech &amp; Enterprise Brands
        </p>
        <div className="flex flex-wrap items-center justify-around gap-6 md:gap-12 opacity-90">
          {brands.map((b) => (
            <span key={b.name} className={`hover:text-[#FEDA15] transition-colors ${b.style}`}>
              {b.name}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
