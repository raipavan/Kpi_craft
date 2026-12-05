import { generatePracticeMetadata, renderPracticePage } from '@/lib/seo/practice-page'

export const dynamic = 'force-dynamic'

export function generateMetadata() {
  return generatePracticeMetadata('services-digital-marketing')
}

export default function DigitalMarketingPage() {
  return renderPracticePage({
    pageKey: 'services-digital-marketing',
    initialCategory: 'Digital Marketing',
  })
}
