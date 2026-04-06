import { posts, categoryMeta } from '../data/posts'

const SITE = 'https://secureminds-blog.vercel.app'

function generateSitemap() {
  const pages = [
    { url: SITE, priority: '1.0', changefreq: 'daily' },
    { url: `${SITE}/blog`, priority: '0.9', changefreq: 'daily' },
    ...Object.keys(categoryMeta).map(cat => ({
      url: `${SITE}/category/${cat}`, priority: '0.8', changefreq: 'weekly'
    })),
    ...posts.map(p => ({
      url: `${SITE}/blog/${p.slug}`, priority: '0.9', changefreq: 'monthly', lastmod: p.date
    })),
  ]
  return `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${pages.map(p => `<url><loc>${p.url}</loc><changefreq>${p.changefreq}</changefreq><priority>${p.priority}</priority>${p.lastmod ? `<lastmod>${p.lastmod}</lastmod>` : ''}</url>`).join('')}</urlset>`
}

export default function Sitemap() { return null }

export async function getServerSideProps({ res }) {
  res.setHeader('Content-Type', 'text/xml')
  res.setHeader('Cache-Control', 'public, s-maxage=86400')
  res.write(generateSitemap())
  res.end()
  return { props: {} }
}
