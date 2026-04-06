import Head from 'next/head'

const SITE = 'https://secureminds-blog.vercel.app'
const NAME = 'SecureMinds Blog'
const DESC = "Pakistan's #1 cybersecurity blog. CTF writeups, ethical hacking tutorials, bug bounty tips, and worldwide security challenges."

export default function SEO({ title, description, keywords = [], article, canonical }) {
  const fullTitle = title ? `${title} | ${NAME}` : `${NAME} — Cybersecurity, CTF & Bug Bounty`
  const desc = description || DESC
  const url = canonical || SITE
  const allKeywords = ['cybersecurity blog', 'CTF writeups', 'ethical hacking', 'bug bounty', 'penetration testing', 'Pakistan cybersecurity', 'OSCP', 'HackTheBox', ...keywords].join(', ')

  return (
    <Head>
      <title>{fullTitle}</title>
      <meta name="description" content={desc} />
      <meta name="keywords" content={allKeywords} />
      <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />
      <meta name="author" content="SecureMinds Team" />
      <link rel="canonical" href={url} />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <meta name="theme-color" content="#0a0a0f" />

      <meta property="og:type" content={article ? 'article' : 'website'} />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={desc} />
      <meta property="og:site_name" content={NAME} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={desc} />

      {article && (
        <>
          <meta property="article:published_time" content={article.publishedTime} />
          <meta property="article:author" content={article.author} />
          {article.tags && article.tags.map(t => <meta key={t} property="article:tag" content={t} />)}
        </>
      )}

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(
        article ? {
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: title,
          description: desc,
          datePublished: article.publishedTime,
          author: { '@type': 'Organization', name: 'SecureMinds Team' },
          publisher: { '@type': 'Organization', name: NAME },
        } : {
          '@context': 'https://schema.org',
          '@type': 'WebSite',
          name: NAME,
          url: SITE,
          description: desc,
        }
      )}} />

      <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🛡️</text></svg>" />
    </Head>
  )
}
