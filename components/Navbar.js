import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/router'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const router = useRouter()

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  const links = [
    { href: '/', label: 'Home' },
    { href: '/category/ctf', label: 'CTF Writeups' },
    { href: '/category/ethical', label: 'Ethical Hacking' },
    { href: '/category/bugbounty', label: 'Bug Bounty' },
    { href: '/category/worldwide', label: 'Worldwide' },
  ]

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50,
      background: scrolled ? 'rgba(10,10,15,0.96)' : 'transparent',
      backdropFilter: scrolled ? 'blur(12px)' : 'none',
      borderBottom: scrolled ? '1px solid #2a2a45' : 'none',
      transition: 'all 0.3s',
    }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 64 }}>
        <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none' }}>
          <div style={{ width: 32, height: 32, background: '#c8ff00', borderRadius: 4, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#0a0a0f', fontWeight: 700, fontSize: 12, fontFamily: 'JetBrains Mono, monospace' }}>SM</div>
          <span style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 18, color: '#fff' }}>
            Secure<span style={{ color: '#c8ff00' }}>Minds</span>
          </span>
        </Link>

        <div style={{ display: 'flex', gap: 4, alignItems: 'center' }} className="hidden-mobile">
          {links.map(l => (
            <Link key={l.href} href={l.href} style={{
              padding: '8px 14px', borderRadius: 6, fontSize: 14, fontWeight: 500,
              color: router.pathname === l.href || router.asPath === l.href ? '#c8ff00' : '#8888aa',
              background: router.pathname === l.href ? 'rgba(200,255,0,0.08)' : 'transparent',
              textDecoration: 'none', transition: 'color 0.2s',
            }}>{l.label}</Link>
          ))}
          <Link href="/newsletter" style={{
            padding: '8px 16px', border: '1px solid #c8ff00', color: '#c8ff00',
            borderRadius: 6, fontSize: 13, fontWeight: 600, textDecoration: 'none',
            transition: 'all 0.2s', marginLeft: 8,
          }}>Subscribe</Link>
        </div>

        <button onClick={() => setOpen(!open)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#aaaacc', display: 'none' }} className="show-mobile">
          ☰
        </button>
      </div>

      {open && (
        <div style={{ background: '#0a0a0f', borderBottom: '1px solid #2a2a45', padding: '12px 24px' }}>
          {links.map(l => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)} style={{ display: 'block', padding: '10px 0', color: '#aaaacc', textDecoration: 'none', borderBottom: '1px solid #1a1a2e', fontSize: 15 }}>{l.label}</Link>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .hidden-mobile { display: none !important; }
          .show-mobile { display: block !important; }
        }
      `}</style>
    </nav>
  )
}
