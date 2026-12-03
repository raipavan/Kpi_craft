export interface SeoAnalysisResult {
  score: number // 0 - 100
  grade: 'GOOD' | 'OK' | 'POOR'
  color: string
  checks: {
    id: string
    label: string
    status: 'pass' | 'warn' | 'fail'
    message: string
  }[]
  metrics: {
    wordCount: number
    keywordCount: number
    keywordDensity: number
    titleLength: number
    descLength: number
    h2Count: number
    hasH2WithKeyword: boolean
    hasInternalLinks: boolean
    hasExternalLinks: boolean
    readingTimeMinutes: number
  }
}

export function analyzeOnPageSeo(params: {
  content: string
  focusKeyword: string
  seoTitle: string
  seoDescription: string
  slug: string
}): SeoAnalysisResult {
  const { content = '', focusKeyword = '', seoTitle = '', seoDescription = '', slug = '' } = params

  const cleanKeyword = focusKeyword.trim().toLowerCase()
  const lowerContent = content.toLowerCase()
  const lowerTitle = seoTitle.toLowerCase()
  const lowerDesc = seoDescription.toLowerCase()
  const lowerSlug = slug.toLowerCase()

  // Calculate basic metrics
  const words = content.replace(/<[^>]*>/g, ' ').match(/\b[\w'-]+\b/g) || []
  const wordCount = words.length
  const readingTimeMinutes = Math.max(1, Math.ceil(wordCount / 200))

  let keywordCount = 0
  if (cleanKeyword.length > 0) {
    const escaped = cleanKeyword.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    const regex = new RegExp(`\\b${escaped}\\b`, 'gi')
    const matches = content.match(regex)
    keywordCount = matches ? matches.length : 0
  }

  const keywordDensity = wordCount > 0 ? Number(((keywordCount / wordCount) * 100).toFixed(2)) : 0
  const titleLength = seoTitle.length
  const descLength = seoDescription.length

  // Subheading checks
  const h2Matches = content.match(/<h2[^>]*>(.*?)<\/h2>|##\s+(.*)/gi) || []
  const h2Count = h2Matches.length
  const hasH2WithKeyword = cleanKeyword.length > 0 && h2Matches.some((h2) => h2.toLowerCase().includes(cleanKeyword))

  // Link checks
  const hasInternalLinks = /href=["'](\/|#)/i.test(content) || /\[.*?\]\((\/|#)/i.test(content)
  const hasExternalLinks = /href=["']https?:\/\//i.test(content) || /\[.*?\]\(https?:\/\//i.test(content)

  const checks: SeoAnalysisResult['checks'] = []
  let totalScore = 0

  // 1. Focus Keyword presence
  if (!cleanKeyword) {
    checks.push({
      id: 'keyword-set',
      label: 'Focus Keyword Defined',
      status: 'fail',
      message: 'Add a target focus keyword to trigger comprehensive on-page SEO analysis.',
    })
  } else {
    totalScore += 10
    checks.push({
      id: 'keyword-set',
      label: 'Focus Keyword Defined',
      status: 'pass',
      message: `Focus keyword "${cleanKeyword}" is set.`,
    })

    // 2. Keyword in SEO Title
    if (lowerTitle.includes(cleanKeyword)) {
      totalScore += 15
      const startsWith = lowerTitle.startsWith(cleanKeyword) || lowerTitle.indexOf(cleanKeyword) < 15
      checks.push({
        id: 'keyword-title',
        label: 'Focus Keyword in Title',
        status: 'pass',
        message: startsWith
          ? 'Keyword appears near the beginning of the SEO Title.'
          : 'Keyword appears in the SEO Title.',
      })
    } else {
      checks.push({
        id: 'keyword-title',
        label: 'Focus Keyword in Title',
        status: 'fail',
        message: 'The focus keyword does not appear in the SEO Title tag.',
      })
    }

    // 3. Keyword in Meta Description
    if (lowerDesc.includes(cleanKeyword)) {
      totalScore += 15
      checks.push({
        id: 'keyword-desc',
        label: 'Keyword in Meta Description',
        status: 'pass',
        message: 'The focus keyword appears in the meta description.',
      })
    } else {
      checks.push({
        id: 'keyword-desc',
        label: 'Keyword in Meta Description',
        status: 'fail',
        message: 'The focus keyword does not appear in the meta description.',
      })
    }

    // 4. Keyword in URL slug
    const slugWithoutHyphens = lowerSlug.replace(/-/g, ' ')
    if (slugWithoutHyphens.includes(cleanKeyword) || lowerSlug.includes(cleanKeyword.replace(/\s+/g, '-'))) {
      totalScore += 10
      checks.push({
        id: 'keyword-slug',
        label: 'Keyword in URL Slug',
        status: 'pass',
        message: 'Focus keyword is included in the URL permalink slug.',
      })
    } else {
      checks.push({
        id: 'keyword-slug',
        label: 'Keyword in URL Slug',
        status: 'warn',
        message: 'Consider including the focus keyword in the URL slug.',
      })
    }

    // 5. Keyword in Content Introduction
    const first100Words = words.slice(0, 100).join(' ').toLowerCase()
    if (first100Words.includes(cleanKeyword)) {
      totalScore += 10
      checks.push({
        id: 'keyword-intro',
        label: 'Keyword in Introduction',
        status: 'pass',
        message: 'Focus keyword appears within the first 100 words of content.',
      })
    } else {
      checks.push({
        id: 'keyword-intro',
        label: 'Keyword in Introduction',
        status: 'warn',
        message: 'The focus keyword should appear in the opening paragraph.',
      })
    }

    // 6. Keyword in H2 / H3
    if (hasH2WithKeyword) {
      totalScore += 10
      checks.push({
        id: 'keyword-h2',
        label: 'Keyword in Subheadings',
        status: 'pass',
        message: 'Focus keyword is present in at least one H2/H3 subheading.',
      })
    } else {
      checks.push({
        id: 'keyword-h2',
        label: 'Keyword in Subheadings',
        status: 'warn',
        message: 'Use the focus keyword or related variations in an H2/H3 subheading.',
      })
    }

    // 7. Keyword Density
    if (keywordDensity >= 0.8 && keywordDensity <= 2.5) {
      totalScore += 10
      checks.push({
        id: 'keyword-density',
        label: `Keyword Density (${keywordDensity}%)`,
        status: 'pass',
        message: `Optimal keyword density of ${keywordDensity}% (${keywordCount} occurrences).`,
      })
    } else if (keywordDensity > 2.5) {
      totalScore += 4
      checks.push({
        id: 'keyword-density',
        label: `High Keyword Density (${keywordDensity}%)`,
        status: 'warn',
        message: `Keyword appears ${keywordCount} times (${keywordDensity}%). Risk of over-optimization.`,
      })
    } else {
      checks.push({
        id: 'keyword-density',
        label: `Low Keyword Density (${keywordDensity}%)`,
        status: 'warn',
        message: `Keyword appears only ${keywordCount} times. Target a density between 0.8% and 2.5%.`,
      })
    }
  }

  // 8. Title Length Check
  if (titleLength >= 45 && titleLength <= 65) {
    totalScore += 8
    checks.push({
      id: 'title-length',
      label: `SEO Title Length (${titleLength} chars)`,
      status: 'pass',
      message: 'Great title length. It will fit cleanly on Google SERP listings.',
    })
  } else if (titleLength > 65) {
    totalScore += 4
    checks.push({
      id: 'title-length',
      label: `SEO Title Length (${titleLength} chars)`,
      status: 'warn',
      message: 'Title is too long (> 65 chars) and may be truncated on Google.',
    })
  } else {
    checks.push({
      id: 'title-length',
      label: `SEO Title Length (${titleLength} chars)`,
      status: 'warn',
      message: 'Title is too short (< 45 chars). Add compelling branding or secondary keywords.',
    })
  }

  // 9. Meta Description Length Check
  if (descLength >= 120 && descLength <= 160) {
    totalScore += 7
    checks.push({
      id: 'desc-length',
      label: `Description Length (${descLength} chars)`,
      status: 'pass',
      message: 'Ideal description length (120-160 characters).',
    })
  } else if (descLength > 160) {
    totalScore += 3
    checks.push({
      id: 'desc-length',
      label: `Description Length (${descLength} chars)`,
      status: 'warn',
      message: 'Description exceeds 160 characters and will be clipped in search snippets.',
    })
  } else {
    checks.push({
      id: 'desc-length',
      label: `Description Length (${descLength} chars)`,
      status: 'warn',
      message: 'Description is too short. Aim for 120-160 characters to maximize CTR.',
    })
  }

  // 10. Content Depth / Word Count Check
  if (wordCount >= 600) {
    totalScore += 5
    checks.push({
      id: 'content-depth',
      label: `Content Depth (${wordCount} words)`,
      status: 'pass',
      message: `Excellent content depth (${wordCount} words) providing thorough topical coverage.`,
    })
  } else if (wordCount >= 300) {
    totalScore += 3
    checks.push({
      id: 'content-depth',
      label: `Content Depth (${wordCount} words)`,
      status: 'warn',
      message: 'Acceptable word count, but 600+ words rank significantly higher on competitive queries.',
    })
  } else {
    checks.push({
      id: 'content-depth',
      label: `Thin Content (${wordCount} words)`,
      status: 'fail',
      message: 'Content is under 300 words. Search engines treat this as thin content.',
    })
  }

  // Normalize final score to 0-100
  const finalScore = Math.min(100, Math.max(0, totalScore))
  const grade = finalScore >= 80 ? 'GOOD' : finalScore >= 50 ? 'OK' : 'POOR'
  const color = finalScore >= 80 ? '#84cc16' : finalScore >= 50 ? '#f59e0b' : '#ef4444'

  return {
    score: finalScore,
    grade,
    color,
    checks,
    metrics: {
      wordCount,
      keywordCount,
      keywordDensity,
      titleLength,
      descLength,
      h2Count,
      hasH2WithKeyword,
      hasInternalLinks,
      hasExternalLinks,
      readingTimeMinutes,
    },
  }
}
