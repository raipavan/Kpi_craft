import { generatePracticeMetadata, renderPracticePage } from '@/lib/seo/practice-page'

export const dynamic = 'force-dynamic'

export function generateMetadata() {
  return generatePracticeMetadata('services-social-media-marketing')
}

export default function SocialMediaMarketingPage() {
  return renderPracticePage({
    pageKey: 'services-social-media-marketing',
    initialCategory: 'Social Media Marketing',
  })
}
