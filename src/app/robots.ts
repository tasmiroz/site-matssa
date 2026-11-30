import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/', disallow: ['/admin', '/login', '/nova-senha'] },
    sitemap: 'https://www.matssa.com.br/sitemap.xml',
  }
}
