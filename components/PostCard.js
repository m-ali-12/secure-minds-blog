import Link from 'next/link'
import { categoryMeta } from '../data/posts'

const diffColors = {
  Beginner:     { color: '#c8ff00', bg: 'rgba(200,255,0,0.08)',   border: 'rgba(200,255,0,0.3)' },
  Intermediate: { color: '#0095ff', bg: 'rgba(0,149,255,0.08)',   border: 'rgba(0,149,255,0.3)' },
  Advanced:     { color: '#ff8c00', bg: 'rgba(255,140,0,0.08)',   border: 'rgba(255,140,0,0.3)' },
  Expert:       { color: '#ff4d00', bg: 'rgba(255,77,0,0.08)',    border: 'rgba(255,77,0,0.3)' },
}

export default function PostCard({ post, featured = false }) {
  const cat = categoryMeta[post.category]
  const diff = post.difficulty ? diffColors[post.difficulty] : null
  const dateStr = new Date(post.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })

  return (
    <Link href={`/blog/${post.slug}`} style={{ textDecoration: 'none', display: 'block' }}>
      <article style={{
        background: '#1a1a2e',
        border: '1px solid #2a2a45',
        borderRadius: 12,
        padding: 24,
        height: '100%',
        cursor: 'pointer',
        transition: 'transform 0.3s, border-color 0.3s, box-shadow 0.3s',
      }}
        onMouseEnter={e => {
          e.currentTarget.style.transform = 'translateY(-4px)'
          e.currentTarget.style.borderColor = 'rgba(200,255,0,0.4)'
          e.currentTarget.style.boxShadow = '0 20px 40px rgba(0,0,0,0.4)'
        }}
        onMouseLeave={e => {
          e.currentTarget.style.transform = 'translateY(0)'
          e.currentTarget.style.borderColor = '#2a2a45'
          e.currentTarget.style.boxShadow = 'none'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14, flexWrap: 'wrap' }}>
          <span className={`badge ${cat.color}`}>{cat.icon} {cat.label}</span>
          {diff && (
            <span style={{ fontSize: 11, fontFamily: 'JetBrains Mono,monospace', color: diff.color, background: diff.bg, border: `1px solid ${diff.border}`, padding: '2px 8px', borderRadius: 4 }}>
              {post.difficulty}
            </span>
          )}
        </div>

        <h2 style={{ fontFamily: 'Syne,sans-serif', fontWeight: 700, fontSize: 17, color: '#fff', lineHeight: 1.35, marginBottom: 10, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
          {post.title}
        </h2>

        <p style={{ color: '#8888aa', fontSize: 14, lineHeight: 1.6, marginBottom: 16, display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
          {post.excerpt}
        </p>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 12, fontFamily: 'JetBrains Mono,monospace', color: '#8888aa' }}>
          <span>{dateStr}</span>
          <span style={{ color: '#c8ff00' }}>{post.readTime} →</span>
        </div>
      </article>
    </Link>
  )
}
