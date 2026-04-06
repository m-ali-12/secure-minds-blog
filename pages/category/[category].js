import Navbar from '../../components/Navbar'
import Footer from '../../components/Footer'
import PostCard from '../../components/PostCard'
import SEO from '../../components/SEO'
import { posts, getPostsByCategory, categoryMeta } from '../../data/posts'

export default function CategoryPage({ category, categoryPosts }) {
  const cat = categoryMeta[category]
  if (!cat) return null

  return (
    <>
      <SEO title={`${cat.label} — SecureMinds Blog`} description={cat.desc} keywords={[cat.label, 'cybersecurity']} />
      <Navbar />
      <main style={{ paddingTop: 96, maxWidth: 1280, margin: '0 auto', padding: '96px 24px 80px' }}>
        <div style={{ paddingBottom: 48, borderBottom: '1px solid #2a2a45', marginBottom: 40 }}>
          <div style={{ fontSize: 52, marginBottom: 16 }}>{cat.icon}</div>
          <h1 style={{ fontFamily: 'Syne,sans-serif', fontWeight: 800, color: '#fff', fontSize: 40, marginBottom: 8 }}>{cat.label}</h1>
          <p style={{ color: '#8888aa', fontSize: 18, maxWidth: 500 }}>{cat.desc}</p>
          <div style={{ color: '#c8ff00', fontFamily: 'monospace', fontSize: 13, marginTop: 12 }}>{categoryPosts.length} articles</div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 20 }}>
          {categoryPosts.map(post => <PostCard key={post.slug} post={post} featured />)}
        </div>
      </main>
      <Footer />
    </>
  )
}

export async function getStaticPaths() {
  return {
    paths: Object.keys(categoryMeta).map(cat => ({ params: { category: cat } })),
    fallback: false,
  }
}

export async function getStaticProps({ params }) {
  const category = params.category
  const categoryPosts = getPostsByCategory(category)
  return { props: { category, categoryPosts } }
}
