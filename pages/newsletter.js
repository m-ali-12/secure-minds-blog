import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import SEO from '../components/SEO'

export default function Newsletter() {
  return (
    <>
      <SEO title="Subscribe — Weekly Security Digest" description="Get the best CTF writeups, CVE breakdowns, and bug bounty tips delivered weekly. Free forever." />
      <Navbar />
      <main style={{ paddingTop: 96, minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '120px 24px' }}>
        <div style={{ maxWidth: 480, width: '100%', textAlign: 'center' }}>
          <div style={{ fontSize: 52, marginBottom: 24 }}>📬</div>
          <h1 style={{ fontFamily: 'Syne,sans-serif', fontWeight: 800, color: '#fff', fontSize: 38, marginBottom: 16 }}>
            Weekly Security<br /><span style={{ color: '#c8ff00' }}>Digest</span>
          </h1>
          <p style={{ color: '#8888aa', fontSize: 17, marginBottom: 36, lineHeight: 1.6 }}>
            Every Sunday — best CTF writeups, new CVEs explained, bug bounty tips, and worldwide competition updates. Free forever.
          </p>
          <div style={{ background: '#1a1a2e', border: '1px solid #2a2a45', borderRadius: 20, padding: 32 }}>
            <input type="text" placeholder="Your name" style={{ width: '100%', background: '#0a0a0f', border: '1px solid #2a2a45', color: '#fff', padding: '12px 16px', borderRadius: 10, fontSize: 14, outline: 'none', marginBottom: 12, display: 'block' }} />
            <input type="email" placeholder="your@email.com" style={{ width: '100%', background: '#0a0a0f', border: '1px solid #2a2a45', color: '#fff', padding: '12px 16px', borderRadius: 10, fontSize: 14, outline: 'none', marginBottom: 16, display: 'block' }} />
            <button style={{ width: '100%', padding: 14, background: '#c8ff00', color: '#0a0a0f', fontWeight: 700, fontSize: 15, borderRadius: 10, border: 'none', cursor: 'pointer', marginBottom: 12 }}>
              Subscribe Free →
            </button>
            <p style={{ color: '#8888aa', fontSize: 12, fontFamily: 'monospace' }}>No spam. Unsubscribe anytime.</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 12, marginTop: 24 }}>
            {[['10K+','Subscribers'],['Weekly','Frequency'],['100%','Free']].map(([n,l]) => (
              <div key={l} style={{ background: '#1a1a2e', border: '1px solid #2a2a45', borderRadius: 12, padding: 16 }}>
                <div style={{ fontFamily: 'Syne,sans-serif', fontWeight: 700, color: '#c8ff00', fontSize: 20 }}>{n}</div>
                <div style={{ color: '#8888aa', fontSize: 12, fontFamily: 'monospace' }}>{l}</div>
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
