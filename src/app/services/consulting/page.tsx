import { generatePracticeMetadata, renderPracticePage } from '@/lib/seo/practice-page'

export const dynamic = 'force-dynamic'

export function generateMetadata() {
  return generatePracticeMetadata('services-consulting')
}

export default function ConsultingPage() {
  return renderPracticePage({
    pageKey: 'services-consulting',
    initialCategory: 'Consulting',
  })
}
