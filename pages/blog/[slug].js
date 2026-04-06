import Link from 'next/link'
import Navbar from '../../components/Navbar'
import Footer from '../../components/Footer'
import SEO from '../../components/SEO'
import PostCard from '../../components/PostCard'
import { posts, getPostBySlug, categoryMeta } from '../../data/posts'

function renderContent(content) {
  const lines = content.split('\n')
  const elements = []
  let i = 0

  while (i < lines.length) {
    const line = lines[i]

    if (line.startsWith('```')) {
      const codeLines = []
      i++
      while (i < lines.length && !lines[i].startsWith('```')) {
        codeLines.push(lines[i])
        i++
      }
      elements.push(<pre key={i}><code>{codeLines.join('\n')}</code></pre>)
    } else if (line.startsWith('## ')) {
      elements.push(<h2 key={i}>{line.slice(3)}</h2>)
    } else if (line.startsWith('### ')) {
      elements.push(<h3 key={i}>{line.slice(4)}</h3>)
    } else if (line.startsWith('| ')) {
      const cells = line.split('|').filter(c => c.trim() && !c.trim().match(/^[-\s]+$/))
      if (cells.length > 0) {
        elements.push(
          <div key={i} style={{ display: 'grid', gridTemplateColumns: `repeat(${cells.length}, 1fr)`, gap: 8, padding: '8px 0', borderBottom: '1px solid #2a2a45', fontSize: 14 }}>
            {cells.map((c, j) => <span key={j} style={{ color: j === 0 ? '#aaaacc' : '#8888aa' }}>{c.trim()}</span>)}
          </div>
        )
      }
    } else if (line.match(/^\d+\.\s/) || line.startsWith('- ')) {
      elements.push(<li key={i} style={{ color: '#aaaacc', marginBottom: 6, marginLeft: 20 }}>{line.replace(/^\d+\.\s|-\s/, '').trim()}</li>)
    } else if (line.startsWith('**') && line.endsWith('**') && line.length > 4) {
      elements.push(<strong key={i} style={{ color: '#fff', display: 'block', marginBottom: 8 }}>{line.slice(2, -2)}</strong>)
    } else if (line.trim() === '') {
      elements.push(<div key={i} style={{ height: 12 }} />)
    } else {
      elements.push(<p key={i} style={{ color: '#aaaacc', lineHeight: 1.75, marginBottom: 4 }}>{line}</p>)
    }
    i++
  }
  return elements
}

export default function BlogPost({ post, related }) {
  if (!post) return null
  const cat = categoryMeta[post.category]

  return (
    <>
      <SEO
        title={post.title}
        description={post.excerpt}
        keywords={post.tags}
        canonical={`https://secureminds-blog.vercel.app/blog/${post.slug}`}
        article={{ publishedTime: post.date, author: post.author, tags: post.tags }}
      />
      <Navbar />

      <main style={{ paddingTop: 96 }}>
        <header style={{ maxWidth: 820, margin: '0 auto', padding: '48px 24px 40px', borderBottom: '1px solid #2a2a45' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 24 }}>
            <Link href={`/category/${post.category}`} style={{ textDecoration: 'none' }}>
              <span className={`badge ${cat.color}`}>{cat.icon} {cat.label}</span>
            </Link>
            {post.difficulty && (
              <span style={{ fontSize: 11, fontFamily: 'monospace', border: '1px solid #2a2a45', color: '#8888aa', padding: '3px 10px', borderRadius: 4 }}>{post.difficulty}</span>
            )}
          </div>

          <h1 style={{ fontFamily: 'Syne,sans-serif', fontWeight: 800, color: '#fff', fontSize: 'clamp(24px,3.5vw,38px)', lineHeight: 1.25, marginBottom: 20 }}>
            {post.title}
          </h1>

          <p style={{ color: '#8888aa', fontSize: 18, lineHeight: 1.6, marginBottom: 24 }}>{post.excerpt}</p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 20, fontSize: 13, fontFamily: 'JetBrains Mono,monospace', color: '#8888aa', paddingBottom: 24 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{ width: 28, height: 28, background: '#c8ff00', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#0a0a0f', fontSize: 12, fontWeight: 700 }}>S</div>
              <span>{post.author}</span>
            </div>
            <span>·</span>
            <span>{new Date(post.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
            <span>·</span>
            <span style={{ color: '#c8ff00' }}>{post.readTime}</span>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {post.tags.map(tag => (
              <span key={tag} style={{ fontSize: 12, fontFamily: 'monospace', background: '#1a1a2e', color: '#8888aa', border: '1px solid #2a2a45', padding: '4px 10px', borderRadius: 20 }}>#{tag}</span>
            ))}
          </div>
        </header>

        <article className="prose-body" style={{ maxWidth: 820, margin: '0 auto', padding: '40px 24px 60px' }}>
          {renderContent(post.content)}
        </article>

        <div style={{ maxWidth: 820, margin: '0 auto', padding: '0 24px 60px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '24px 0', borderTop: '1px solid #2a2a45', borderBottom: '1px solid #2a2a45', flexWrap: 'wrap', gap: 16 }}>
            <div style={{ display: 'flex', gap: 12 }}>
              {['Share on Twitter', 'Share on LinkedIn', 'Copy Link'].map(s => (
                <button key={s} style={{ fontSize: 12, fontFamily: 'monospace', background: '#1a1a2e', border: '1px solid #2a2a45', color: '#8888aa', padding: '8px 14px', borderRadius: 8, cursor: 'pointer' }}>{s}</button>
              ))}
            </div>
            <Link href="/" style={{ color: '#8888aa', fontSize: 14, fontFamily: 'monospace', textDecoration: 'none' }}>← Back to Blog</Link>
          </div>
        </div>

        {related.length > 0 && (
          <section style={{ maxWidth: 1280, margin: '0 auto', padding: '0 24px 80px' }}>
            <div style={{ marginBottom: 28 }}>
              <div style={{ color: '#c8ff00', fontFamily: 'monospace', fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 4 }}>// More Reading</div>
              <h2 style={{ fontFamily: 'Syne,sans-serif', fontWeight: 700, fontSize: 26, color: '#fff' }}>Related Articles</h2>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px,1fr))', gap: 20 }}>
              {related.map(p => <PostCard key={p.slug} post={p} featured />)}
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  )
}

export async function getStaticPaths() {
  return {
    paths: posts.map(p => ({ params: { slug: p.slug } })),
    fallback: false,
  }
}

export async function getStaticProps({ params }) {
  const post = getPostBySlug(params.slug)
  if (!post) return { notFound: true }
  const related = posts.filter(p => p.slug !== post.slug && p.category === post.category).slice(0, 3)
  return { props: { post, related } }
}
