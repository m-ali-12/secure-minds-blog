import Link from 'next/link'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import PostCard from '../components/PostCard'
import SEO from '../components/SEO'
import { posts, getFeaturedPosts, categoryMeta } from '../data/posts'

var ticker = [
  '🚨 CVE-2024-4671 Chrome Zero-Day — Update Now',
  '🏆 DEF CON CTF 2024 Registration Opens June',
  '💰 HackerOne Pays $10M in Q1 2024 Bounties',
  '🌍 Google CTF 2024 — June 21-23 Register Now',
  '📚 OWASP Top 10 2024 Draft Released',
  '🔥 PicoCTF 2024 Winners Announced',
]

export default function Home() {
  var featured = getFeaturedPosts().slice(0, 3)
  var latest = posts.slice(0, 6)

  return (
    <>
      <SEO />
      <Navbar />

      {/* Ticker */}
      <div style={{position:'fixed',top:64,left:0,right:0,zIndex:40,background:'#c8ff00',padding:'6px 0',overflow:'hidden'}}>
        <div className="ticker-wrap">
          <div className="ticker-inner">
            {ticker.concat(ticker).map(function(item, i) {
              return <span key={i} style={{color:'#0a0a0f',fontSize:12,fontFamily:'monospace',fontWeight:600,padding:'0 40px',whiteSpace:'nowrap'}}>{item}</span>
            })}
          </div>
        </div>
      </div>

      <main style={{paddingTop:104}}>

        {/* Hero */}
        <section style={{maxWidth:1280,margin:'0 auto',padding:'80px 24px',position:'relative',overflow:'hidden'}}>
          <div style={{position:'absolute',top:0,right:0,width:400,height:400,background:'rgba(200,255,0,0.04)',borderRadius:'50%',filter:'blur(60px)',pointerEvents:'none'}} />
          <div style={{position:'absolute',inset:0,backgroundImage:'linear-gradient(rgba(200,255,0,0.03) 1px,transparent 1px),linear-gradient(90deg,rgba(200,255,0,0.03) 1px,transparent 1px)',backgroundSize:'60px 60px',pointerEvents:'none'}} />

          <div className="fade-up">
            <div style={{display:'inline-flex',alignItems:'center',gap:8,background:'rgba(200,255,0,0.08)',border:'1px solid rgba(200,255,0,0.25)',borderRadius:100,padding:'6px 16px',marginBottom:24}}>
              <span style={{width:8,height:8,background:'#c8ff00',borderRadius:'50%',display:'inline-block'}} />
              <span style={{color:'#c8ff00',fontSize:11,fontFamily:'monospace',fontWeight:600,letterSpacing:'0.12em',textTransform:'uppercase'}}>Live Security Research</span>
            </div>
          </div>

          <h1 className="fade-up d1" style={{fontFamily:'Syne,sans-serif',fontWeight:800,fontSize:'clamp(36px,6vw,72px)',color:'#fff',lineHeight:1.1,marginBottom:24}}>
            Hack Smart.<br />
            <span className="gradient-text">Think Secure.</span>
          </h1>

          <p className="fade-up d2" style={{color:'#8888aa',fontSize:'clamp(16px,2vw,20px)',maxWidth:600,marginBottom:40,lineHeight:1.7}}>
            Pakistan&apos;s #1 cybersecurity blog. CTF writeups, ethical hacking tutorials, bug bounty tips, and worldwide security challenges — all in one place.
          </p>

          <div className="fade-up d3" style={{display:'flex',flexWrap:'wrap',gap:16}}>
            <Link href="/category/ctf" style={{padding:'12px 28px',background:'#c8ff00',color:'#0a0a0f',fontWeight:700,borderRadius:8,textDecoration:'none',fontSize:14}}>
              🚩 Read CTF Writeups
            </Link>
            <Link href="/category/bugbounty" style={{padding:'12px 28px',border:'1px solid #2a2a45',color:'#aaaacc',borderRadius:8,textDecoration:'none',fontSize:14}}>
              💰 Bug Bounty Tips
            </Link>
          </div>

          <div className="fade-up d4" style={{display:'flex',gap:40,marginTop:56,paddingTop:40,borderTop:'1px solid #2a2a45'}}>
            {[['50+','Articles'],['20+','CTF Writeups'],['10K+','Monthly Readers']].map(function(s) {
              return (
                <div key={s[1]}>
                  <div style={{fontFamily:'Syne,sans-serif',fontWeight:700,fontSize:28,color:'#c8ff00'}}>{s[0]}</div>
                  <div style={{fontSize:12,color:'#8888aa',fontFamily:'monospace'}}>{s[1]}</div>
                </div>
              )
            })}
          </div>
        </section>

        {/* Category Pills */}
        <section style={{maxWidth:1280,margin:'0 auto',padding:'0 24px 40px'}}>
          <div style={{display:'flex',flexWrap:'wrap',gap:10}}>
            {Object.entries(categoryMeta).map(function(entry) {
              var key = entry[0]; var cat = entry[1]
              return (
                <Link key={key} href={'/category/' + key} style={{textDecoration:'none'}}>
                  <span className={'badge ' + cat.color} style={{cursor:'pointer'}}>{cat.icon} {cat.label}</span>
                </Link>
              )
            })}
          </div>
        </section>

        {/* Featured */}
        <section style={{maxWidth:1280,margin:'0 auto',padding:'0 24px 80px'}}>
          <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-end',marginBottom:32}}>
            <div>
              <div style={{color:'#c8ff00',fontFamily:'monospace',fontSize:11,textTransform:'uppercase',letterSpacing:'0.1em',marginBottom:4}}>// Featured</div>
              <h2 style={{fontFamily:'Syne,sans-serif',fontWeight:700,fontSize:26,color:'#fff'}}>Top Picks This Week</h2>
            </div>
            <Link href="/blog" style={{color:'#8888aa',fontSize:14,fontFamily:'monospace',textDecoration:'none'}}>View all →</Link>
          </div>
          <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(300px,1fr))',gap:20}}>
            {featured.map(function(post) { return <PostCard key={post.slug} post={post} /> })}
          </div>
        </section>

        {/* Latest + Sidebar */}
        <section style={{maxWidth:1280,margin:'0 auto',padding:'0 24px 80px'}}>
          <div style={{display:'grid',gridTemplateColumns:'1fr 320px',gap:40}}>
            <div>
              <div style={{marginBottom:24}}>
                <div style={{color:'#c8ff00',fontFamily:'monospace',fontSize:11,textTransform:'uppercase',letterSpacing:'0.1em',marginBottom:4}}>// Latest</div>
                <h2 style={{fontFamily:'Syne,sans-serif',fontWeight:700,fontSize:26,color:'#fff'}}>Recent Articles</h2>
              </div>
              <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(280px,1fr))',gap:16}}>
                {latest.map(function(post) { return <PostCard key={post.slug} post={post} /> })}
              </div>
            </div>

            <aside style={{display:'flex',flexDirection:'column',gap:20}}>
              {/* Tags */}
              <div style={{background:'#1a1a2e',border:'1px solid #2a2a45',borderRadius:12,padding:24}}>
                <div style={{fontFamily:'Syne,sans-serif',fontWeight:600,color:'#fff',fontSize:13,marginBottom:16,textTransform:'uppercase',letterSpacing:'0.1em'}}>🔥 Trending Topics</div>
                <div style={{display:'flex',flexWrap:'wrap',gap:8}}>
                  {['SQL Injection','XSS','IDOR','OSCP','Bug Bounty','CTF','Zero-Day','Recon','Burp Suite','Metasploit','Python','OWASP'].map(function(tag) {
                    return <span key={tag} style={{fontSize:11,fontFamily:'monospace',background:'#252540',color:'#8888aa',border:'1px solid #2a2a45',padding:'5px 10px',borderRadius:6}}>{tag}</span>
                  })}
                </div>
              </div>

              {/* Resources */}
              <div style={{background:'#1a1a2e',border:'1px solid #2a2a45',borderRadius:12,padding:24}}>
                <div style={{fontFamily:'Syne,sans-serif',fontWeight:600,color:'#fff',fontSize:13,marginBottom:16,textTransform:'uppercase',letterSpacing:'0.1em'}}>📚 Free Resources</div>
                {[['https://portswigger.net/web-security','PortSwigger Academy'],['https://tryhackme.com','TryHackMe'],['https://picoctf.org','picoCTF'],['https://hackthebox.com','HackTheBox'],['https://ctftime.org','CTFtime.org']].map(function(r) {
                  return (
                    <div key={r[0]} style={{display:'flex',justifyContent:'space-between',marginBottom:12,alignItems:'center'}}>
                      <a href={r[0]} target="_blank" rel="noopener noreferrer" style={{color:'#aaaacc',fontSize:14,textDecoration:'none'}}>{r[1]}</a>
                      <span style={{fontSize:11,fontFamily:'monospace',background:'rgba(200,255,0,0.08)',color:'#c8ff00',border:'1px solid rgba(200,255,0,0.2)',padding:'2px 8px',borderRadius:4}}>Free</span>
                    </div>
                  )
                })}
              </div>

              {/* Newsletter */}
              <div style={{background:'linear-gradient(135deg,rgba(200,255,0,0.06),#1a1a2e)',border:'1px solid rgba(200,255,0,0.15)',borderRadius:12,padding:24}}>
                <div style={{fontFamily:'Syne,sans-serif',fontWeight:700,color:'#fff',fontSize:16,marginBottom:8}}>Weekly Security Digest</div>
                <p style={{color:'#8888aa',fontSize:13,marginBottom:16,lineHeight:1.5}}>Best CTF writeups, CVE breakdowns, and bug bounty tips every week.</p>
                <input type="email" placeholder="your@email.com" style={{width:'100%',background:'#0a0a0f',border:'1px solid #2a2a45',color:'#fff',padding:'10px 12px',borderRadius:8,fontSize:14,outline:'none',marginBottom:10,display:'block'}} />
                <button style={{width:'100%',padding:10,background:'#c8ff00',color:'#0a0a0f',fontWeight:700,fontSize:14,borderRadius:8,border:'none',cursor:'pointer'}}>Subscribe Free</button>
              </div>

              {/* CTF Calendar */}
              <div style={{background:'#1a1a2e',border:'1px solid #2a2a45',borderRadius:12,padding:24}}>
                <div style={{fontFamily:'Syne,sans-serif',fontWeight:600,color:'#fff',fontSize:13,marginBottom:16,textTransform:'uppercase',letterSpacing:'0.1em'}}>🗓️ Upcoming CTFs</div>
                {[['Google CTF 2024','Jun 21-23','Elite'],['DEF CON CTF','Aug 8-11','Elite'],['HTB Apocalypse','Mar 2024','Mid'],['HITCON CTF','Oct 2024','Adv']].map(function(c) {
                  return (
                    <div key={c[0]} style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:14}}>
                      <div>
                        <div style={{color:'#aaaacc',fontSize:14}}>{c[0]}</div>
                        <div style={{color:'#8888aa',fontSize:12,fontFamily:'monospace'}}>{c[1]}</div>
                      </div>
                      <span style={{fontSize:11,fontFamily:'monospace',color:'#c8ff00',border:'1px solid rgba(200,255,0,0.3)',padding:'2px 8px',borderRadius:4}}>{c[2]}</span>
                    </div>
                  )
                })}
              </div>
            </aside>
          </div>
        </section>

        {/* CTA */}
        <section style={{maxWidth:1280,margin:'0 auto',padding:'0 24px 80px'}}>
          <div style={{background:'#1a1a2e',border:'1px solid #2a2a45',borderRadius:20,padding:60,textAlign:'center',position:'relative',overflow:'hidden'}}>
            <div style={{position:'absolute',inset:0,backgroundImage:'radial-gradient(#c8ff00 1px,transparent 1px)',backgroundSize:'30px 30px',opacity:0.04,pointerEvents:'none'}} />
            <h2 style={{fontFamily:'Syne,sans-serif',fontWeight:800,color:'#fff',fontSize:32,marginBottom:12}}>
              Start Your <span style={{color:'#c8ff00'}}>Hacking Journey</span> Today
            </h2>
            <p style={{color:'#8888aa',marginBottom:32,maxWidth:480,margin:'0 auto 32px'}}>
              Everything you need to go from zero to certified ethical hacker — all free, all in one place.
            </p>
            <div style={{display:'flex',flexWrap:'wrap',justifyContent:'center',gap:16}}>
              <Link href="/category/ethical" style={{padding:'12px 28px',background:'#c8ff00',color:'#0a0a0f',fontWeight:700,borderRadius:8,textDecoration:'none'}}>Start Learning →</Link>
              <Link href="/category/ctf" style={{padding:'12px 28px',border:'1px solid #2a2a45',color:'#aaaacc',borderRadius:8,textDecoration:'none'}}>Browse CTF Writeups</Link>
            </div>
          </div>
        </section>

      </main>
      <Footer />

      <style>{`
        @media(max-width:900px){
          section > div[style*="gridTemplateColumns: 1fr 320px"]{grid-template-columns:1fr!important}
        }
      `}</style>
    </>
  )
}
