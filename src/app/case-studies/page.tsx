import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { MCaseStudiesPage } from '@/components/mandelo/MCaseStudiesPage'

export const dynamic = 'force-dynamic'

export const metadata = {
  title: 'Case studies — growth proof, measured end to end',
  description:
    'How KPI Kraft deploys technical AI SEO, high-converting interface redesigns and algorithmic paid acquisition — with acquisition cost, pipeline and revenue deltas attached.',
}

export default function CaseStudiesPage() {
  return (
    <div className="flex min-h-screen flex-col bg-mandelo-cream text-ink-700">
      <Navbar />
      <main id="main" className="flex-1">
        <MCaseStudiesPage />
      </main>
      <Footer />
    </div>
  )
}
