import type { MetadataRoute } from 'next'

const FALLBACK_BASE = 'https://gitdevfolio.vercel.app'

export default function robots(): MetadataRoute.Robots {
  const base = (process.env.NEXT_PUBLIC_BASE_URL || FALLBACK_BASE).replace(/\/+$/, '')
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/admin', '/api/', '/compare/', '/*?sort=', '/*?q='],
    },
    sitemap: `${base}/sitemap.xml`,
    host: base,
  }
}
