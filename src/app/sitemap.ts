import type { MetadataRoute } from 'next'
import { fetchApprovedSlugPage } from '@/lib/repository'

export const dynamic = 'force-static'
export const revalidate = 3600

const FALLBACK_BASE = 'https://gitdevfolio.vercel.app'
const PAGE = 1000
const MAX_URLS = 45000

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = (process.env.NEXT_PUBLIC_BASE_URL || FALLBACK_BASE).replace(/\/+$/, '')
  const now = new Date()
  const pages: MetadataRoute.Sitemap = [
    { url: `${base}/`, lastModified: now, changeFrequency: 'daily', priority: 1 },
    { url: `${base}/rankings`, lastModified: now, changeFrequency: 'daily', priority: 0.9 },
    { url: `${base}/compare`, lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${base}/submit`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/report`, lastModified: now, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${base}/privacy`, lastModified: now, changeFrequency: 'yearly', priority: 0.2 },
  ]
  try {
    for (let offset = 0; offset < MAX_URLS; offset += PAGE) {
      const rows = await fetchApprovedSlugPage(offset, PAGE)
      for (const r of rows) {
        pages.push({
          url: `${base}/p/${r.slug}`,
          lastModified: new Date(r.updatedAt),
          changeFrequency: 'weekly',
          priority: 0.7,
        })
      }
      if (rows.length < PAGE) break
    }
  } catch {
    // Database not ready yet: serve the static routes without portfolio URLs.
  }
  return pages
}
