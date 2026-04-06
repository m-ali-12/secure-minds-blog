export default function Robots() { return null }

export async function getServerSideProps({ res }) {
  res.setHeader('Content-Type', 'text/plain')
  res.write(`User-agent: *\nAllow: /\nSitemap: https://secureminds-blog.vercel.app/sitemap.xml\nDisallow: /api/\n`)
  res.end()
  return { props: {} }
}
