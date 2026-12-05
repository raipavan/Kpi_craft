import { generatePracticeMetadata, renderPracticePage } from '@/lib/seo/practice-page'

export const dynamic = 'force-dynamic'

export function generateMetadata() {
  return generatePracticeMetadata('services-brand-performance')
}

export default function BrandPerformancePage() {
  return renderPracticePage({
    pageKey: 'services-brand-performance',
    initialCategory: 'Brand Performance',
  })
}
