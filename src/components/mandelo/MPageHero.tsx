import { MReveal } from '@/components/mandelo/MReveal'

interface MPageHeroProps {
  eyebrow: string
  title: React.ReactNode
  lede?: React.ReactNode
  aside?: React.ReactNode
}

export function MPageHero({ eyebrow, title, lede, aside }: MPageHeroProps) {
  return (
    <section className="mk-page-hero">
      <div className="mk-container">
        <div className="mk-page-hero-row">
          <div>
            <MReveal>
              <span className="mk-eyebrow">{eyebrow}</span>
              <h1 className="mk-display mt-5">{title}</h1>
              {lede && <p className="mk-page-lede">{lede}</p>}
            </MReveal>
          </div>
          {aside && <MReveal delay={120}>{aside}</MReveal>}
        </div>
      </div>
    </section>
  )
}
