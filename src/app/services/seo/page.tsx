import { generatePracticeMetadata, renderPracticePage } from '@/lib/seo/practice-page'

export const dynamic = 'force-dynamic'

export function generateMetadata() {
  return generatePracticeMetadata('services-seo')
}

export default function SeoPage() {
  return renderPracticePage({ pageKey: 'services-seo', initialCategory: 'SEO' })
}
