import Link from 'next/link'
import Navbar from '../components/Navbar'

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main style={{ paddingTop: 96, minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '120px 24px' }}>
        <div>
          <div style={{ fontFamily: 'Syne,sans-serif', fontWeight: 800, fontSize: 120, color: '#c8ff00', opacity: 0.15, lineHeight: 1 }}>404</div>
          <div style={{ color: '#c8ff00', fontFamily: 'monospace', fontSize: 13, letterSpacing: '0.1em', marginBottom: 16 }}>// PAGE_NOT_FOUND</div>
          <h1 style={{ fontFamily: 'Syne,sans-serif', fontWeight: 700, color: '#fff', fontSize: 28, marginBottom: 12 }}>Endpoint Not Found</h1>
          <p style={{ color: '#8888aa', marginBottom: 32 }}>This page does not exist. Run recon on the homepage.</p>
          <Link href="/" style={{ padding: '12px 24px', background: '#c8ff00', color: '#0a0a0f', fontWeight: 700, borderRadius: 8, textDecoration: 'none', fontSize: 14 }}>
            ← Back to Home
          </Link>
        </div>
      </main>
    </>
  )
}
