import Link from 'next/link'
import Navbar from '../../components/Navbar'
import Footer from '../../components/Footer'
import SEO from '../../components/SEO'
import PostCard from '../../components/PostCard'
import { posts, getPostBySlug, categoryMeta } from '../../data/posts'

export default function BlogPost(props) {
  var post = props.post
  var related = props.related
  if (!post) return null
  var cat = categoryMeta[post.category]

  return (
    <>
      <SEO
        title={post.title}
        description={post.excerpt}
        keywords={post.tags}
        canonical={'https://secureminds-blog.vercel.app/blog/' + post.slug}
        article={{publishedTime:post.date, author:post.author, tags:post.tags}}
      />
      <Navbar />
      <main style={{paddingTop:96}}>

        {/* Header */}
        <header style={{maxWidth:820,margin:'0 auto',padding:'48px 24px 40px',borderBottom:'1px solid #2a2a45'}}>
          <div style={{display:'flex',flexWrap:'wrap',gap:10,marginBottom:24}}>
            <Link href={'/category/'+post.category} style={{textDecoration:'none'}}>
              <span className={'badge '+cat.color}>{cat.icon} {cat.label}</span>
            </Link>
            {post.difficulty && (
              <span style={{fontSize:11,fontFamily:'monospace',border:'1px solid #2a2a45',color:'#8888aa',padding:'3px 10px',borderRadius:4}}>{post.difficulty}</span>
            )}
          </div>

          <h1 style={{fontFamily:'Syne,sans-serif',fontWeight:800,color:'#fff',fontSize:'clamp(22px,3.5vw,36px)',lineHeight:1.25,marginBottom:20}}>
            {post.title}
          </h1>
          <p style={{color:'#8888aa',fontSize:18,lineHeight:1.6,marginBottom:24}}>{post.excerpt}</p>

          <div style={{display:'flex',flexWrap:'wrap',gap:20,fontSize:13,fontFamily:'monospace',color:'#8888aa',paddingBottom:24}}>
            <div style={{display:'flex',alignItems:'center',gap:8}}>
              <div style={{width:28,height:28,background:'#c8ff00',borderRadius:'50%',display:'flex',alignItems:'center',justifyContent:'center',color:'#0a0a0f',fontSize:12,fontWeight:700}}>S</div>
              <span>{post.author}</span>
            </div>
            <span>·</span>
            <span>{new Date(post.date).toLocaleDateString('en-US',{month:'long',day:'numeric',year:'numeric'})}</span>
            <span>·</span>
            <span style={{color:'#c8ff00'}}>{post.readTime}</span>
          </div>

          <div style={{display:'flex',flexWrap:'wrap',gap:8}}>
            {post.tags.map(function(tag){
              return <span key={tag} style={{fontSize:12,fontFamily:'monospace',background:'#1a1a2e',color:'#8888aa',border:'1px solid #2a2a45',padding:'4px 10px',borderRadius:20}}>#{tag}</span>
            })}
          </div>
        </header>

        {/* Content */}
        <article className="prose" style={{maxWidth:820,margin:'0 auto',padding:'40px 24px 60px'}}
          dangerouslySetInnerHTML={{__html: post.content}}
        />

        {/* Share bar */}
        <div style={{maxWidth:820,margin:'0 auto',padding:'0 24px 60px'}}>
          <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',padding:'24px 0',borderTop:'1px solid #2a2a45',borderBottom:'1px solid #2a2a45',flexWrap:'wrap',gap:16}}>
            <div style={{display:'flex',gap:12}}>
              {['Share on Twitter','Share on LinkedIn','Copy Link'].map(function(s){
                return <button key={s} style={{fontSize:12,fontFamily:'monospace',background:'#1a1a2e',border:'1px solid #2a2a45',color:'#8888aa',padding:'8px 14px',borderRadius:8,cursor:'pointer'}}>{s}</button>
              })}
            </div>
            <Link href="/" style={{color:'#8888aa',fontSize:14,fontFamily:'monospace',textDecoration:'none'}}>← Back to Blog</Link>
          </div>
        </div>

        {/* Related */}
        {related && related.length > 0 && (
          <section style={{maxWidth:1280,margin:'0 auto',padding:'0 24px 80px'}}>
            <div style={{marginBottom:28}}>
              <div style={{color:'#c8ff00',fontFamily:'monospace',fontSize:11,textTransform:'uppercase',letterSpacing:'0.1em',marginBottom:4}}>// More Reading</div>
              <h2 style={{fontFamily:'Syne,sans-serif',fontWeight:700,fontSize:26,color:'#fff'}}>Related Articles</h2>
            </div>
            <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(280px,1fr))',gap:20}}>
              {related.map(function(p){ return <PostCard key={p.slug} post={p} /> })}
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
    paths: posts.map(function(p){ return {params:{slug:p.slug}} }),
    fallback: false
  }
}

export async function getStaticProps(context) {
  var slug = context.params.slug
  var post = getPostBySlug(slug)
  if (!post) return {notFound:true}
  var related = posts.filter(function(p){ return p.slug !== post.slug && p.category === post.category }).slice(0,3)
  return {props:{post:post, related:related}}
}
