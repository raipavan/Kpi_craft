'use client'

import { useState, useEffect } from 'react'

/**
 * Hydrates initial static fallback data on first render (zero layout shift / instant SEO),
 * then fetches live published Strapi v5 content in the browser so edits published in
 * Strapi `/admin` appear immediately on refresh without rebuilding the static site.
 */
export function useStrapiData<T>(fetcher: () => Promise<T>, initialFallback: T): T {
  const [data, setData] = useState<T>(initialFallback)

  useEffect(() => {
    let active = true
    fetcher()
      .then((live) => {
        if (active && live !== null && live !== undefined) {
          setData(live)
        }
      })
      .catch(() => {
        // Keep initialFallback cleanly when Strapi is offline
      })
    return () => {
      active = false
    }
  }, [fetcher])

  return data
}
