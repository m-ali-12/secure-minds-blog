import { posts, categoryMeta } from '../data/posts'

var SITE = 'https://secureminds-blog.vercel.app'

export default function Sitemap() { return null }

export async function getServerSideProps(ctx) {
  var pages = [
    {url:SITE, priority:'1.0', freq:'daily'},
    {url:SITE+'/blog', priority:'0.9', freq:'daily'},
  ]
  Object.keys(categoryMeta).forEach(function(cat){
    pages.push({url:SITE+'/category/'+cat, priority:'0.8', freq:'weekly'})
  })
  posts.forEach(function(p){
    pages.push({url:SITE+'/blog/'+p.slug, priority:'0.9', freq:'monthly', lastmod:p.date})
  })

  var xml = '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'
  pages.forEach(function(p){
    xml += '<url><loc>'+p.url+'</loc><changefreq>'+p.freq+'</changefreq><priority>'+p.priority+'</priority>'
    if (p.lastmod) xml += '<lastmod>'+p.lastmod+'</lastmod>'
    xml += '</url>'
  })
  xml += '</urlset>'

  ctx.res.setHeader('Content-Type','text/xml')
  ctx.res.setHeader('Cache-Control','public,s-maxage=86400')
  ctx.res.write(xml)
  ctx.res.end()
  return {props:{}}
}
