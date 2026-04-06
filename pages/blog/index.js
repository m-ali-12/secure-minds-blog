import { useState } from 'react'
import Navbar from '../../components/Navbar'
import Footer from '../../components/Footer'
import PostCard from '../../components/PostCard'
import SEO from '../../components/SEO'
import { posts, categoryMeta } from '../../data/posts'

export default function BlogIndex() {
  const [active, setActive] = useState('all')
  const filtered = active === 'all' ? posts : posts.filter(p => p.category === active)

  return (
    <>
      <SEO title="All Articles — SecureMinds Blog" description="Browse all cybersecurity articles: CTF writeups, ethical hacking, bug bounty tips, and worldwide security challenges." />
      <Navbar />
      <main style={{ paddingTop: 96, maxWidth: 1280, margin: '0 auto', padding: '96px 24px 80px' }}>
        <div style={{ paddingBottom: 40, borderBottom: '1px solid #2a2a45', marginBottom: 40 }}>
          <div style={{ color: '#c8ff00', fontFamily: 'monospace', fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 8 }}>// All Articles</div>
          <h1 style={{ fontFamily: 'Syne,sans-serif', fontWeight: 800, color: '#fff', fontSize: 40, marginBottom: 8 }}>Security Knowledge Base</h1>
          <p style={{ color: '#8888aa', fontSize: 17 }}>{posts.length} articles on CTF, ethical hacking, bug bounty and more</p>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 40 }}>
          <button
            onClick={() => setActive('all')}
            className={`badge ${active === 'all' ? 'badge-ctf' : ''}`}
            style={active !== 'all' ? { background: '#1a1a2e', border: '1px solid #2a2a45', color: '#8888aa', cursor: 'pointer' } : { cursor: 'pointer' }}
          >
            All ({posts.length})
          </button>
          {Object.entries(categoryMeta).map(([key, cat]) => (
            <button
              key={key}
              onClick={() => setActive(key)}
              className={`badge ${active === key ? cat.color : ''}`}
              style={active !== key ? { background: '#1a1a2e', border: '1px solid #2a2a45', color: '#8888aa', cursor: 'pointer' } : { cursor: 'pointer' }}
            >
              {cat.icon} {cat.label} ({posts.filter(p => p.category === key).length})
            </button>
          ))}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 20 }}>
          {filtered.map(post => <PostCard key={post.slug} post={post} featured />)}
        </div>
      </main>
      <Footer />
    </>
  )
}
