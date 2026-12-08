import { MetadataRoute } from 'next'

const baseUrl = 'https://temizlerelektrik.com'

// lastModified is the date the page content last changed, so update it when editing a page.
const pages: { path: string; lastModified: string; changeFrequency: 'weekly' | 'monthly'; priority: number }[] = [
  { path: '', lastModified: '2026-12-08', changeFrequency: 'weekly', priority: 1 },
  { path: '/services', lastModified: '2026-12-08', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/products', lastModified: '2026-12-08', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/kompanzasyon', lastModified: '2026-11-09', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/kacak-akim-rolesi', lastModified: '2026-11-09', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/references', lastModified: '2026-12-08', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/about', lastModified: '2026-12-08', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/contact', lastModified: '2026-12-08', changeFrequency: 'monthly', priority: 0.8 },
]

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map(({ path, lastModified, changeFrequency, priority }) => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date(lastModified),
    changeFrequency,
    priority,
  }))
}
