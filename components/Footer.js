import Link from 'next/link'

export default function Footer() {
  return (
    <footer style={{ borderTop: '1px solid #2a2a45', background: '#0d0d18', marginTop: 80 }}>
      <div style={{ borderBottom: '1px solid #2a2a45', padding: '40px 24px' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 24 }}>
          <div>
            <div style={{ fontFamily: 'Syne,sans-serif', fontWeight: 700, color: '#fff', fontSize: 18, marginBottom: 6 }}>Stay ahead of threats.</div>
            <div style={{ color: '#8888aa', fontSize: 14 }}>Weekly digest of CVEs, CTF writeups, and bug bounty tips.</div>
          </div>
          <div style={{ display: 'flex', gap: 12 }}>
            <input type="email" placeholder="your@email.com" style={{ background: '#1a1a2e', border: '1px solid #2a2a45', color: '#fff', padding: '10px 16px', borderRadius: 8, fontSize: 14, outline: 'none', width: 220 }} />
            <button style={{ padding: '10px 20px', background: '#c8ff00', color: '#0a0a0f', fontWeight: 600, fontSize: 14, borderRadius: 8, border: 'none', cursor: 'pointer' }}>Subscribe</button>
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '48px 24px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 32 }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
            <div style={{ width: 28, height: 28, background: '#c8ff00', borderRadius: 4, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#0a0a0f', fontWeight: 700, fontSize: 11, fontFamily: 'monospace' }}>SM</div>
            <span style={{ fontFamily: 'Syne,sans-serif', fontWeight: 700, color: '#fff' }}>SecureMinds</span>
          </div>
          <p style={{ color: '#8888aa', fontSize: 13, lineHeight: 1.6 }}>Pakistan's premier cybersecurity blog. Ethical hacking, CTF writeups, bug bounty, and global challenges.</p>
        </div>

        <div>
          <div style={{ fontFamily: 'Syne,sans-serif', fontWeight: 600, color: '#fff', fontSize: 12, marginBottom: 16, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Topics</div>
          {[
            ['/category/ctf', 'CTF Writeups'],
            ['/category/ethical', 'Ethical Hacking'],
            ['/category/bugbounty', 'Bug Bounty'],
            ['/category/news', 'Security News'],
            ['/category/worldwide', 'Worldwide CTF'],
          ].map(([href, label]) => (
            <div key={href} style={{ marginBottom: 8 }}>
              <Link href={href} style={{ color: '#8888aa', fontSize: 14, textDecoration: 'none' }}>{label}</Link>
            </div>
          ))}
        </div>

        <div>
          <div style={{ fontFamily: 'Syne,sans-serif', fontWeight: 600, color: '#fff', fontSize: 12, marginBottom: 16, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Free Resources</div>
          {[
            ['https://portswigger.net/web-security', 'PortSwigger Academy'],
            ['https://tryhackme.com', 'TryHackMe'],
            ['https://hackthebox.com', 'HackTheBox'],
            ['https://ctftime.org', 'CTFtime.org'],
            ['https://picoctf.org', 'picoCTF'],
          ].map(([href, label]) => (
            <div key={href} style={{ marginBottom: 8 }}>
              <a href={href} target="_blank" rel="noopener noreferrer" style={{ color: '#8888aa', fontSize: 14, textDecoration: 'none' }}>{label}</a>
            </div>
          ))}
        </div>

        <div>
          <div style={{ fontFamily: 'Syne,sans-serif', fontWeight: 600, color: '#fff', fontSize: 12, marginBottom: 16, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Legal</div>
          {['Privacy Policy', 'Terms of Use', 'Disclaimer'].map(l => (
            <div key={l} style={{ marginBottom: 8 }}>
              <Link href="#" style={{ color: '#8888aa', fontSize: 14, textDecoration: 'none' }}>{l}</Link>
            </div>
          ))}
          <div style={{ marginTop: 20, padding: 12, background: '#1a1a2e', border: '1px solid #2a2a45', borderRadius: 8 }}>
            <div style={{ color: '#c8ff00', fontSize: 11, fontFamily: 'monospace', marginBottom: 4 }}>⚠️ DISCLAIMER</div>
            <p style={{ color: '#8888aa', fontSize: 11, lineHeight: 1.6 }}>For educational purposes only. Only test systems you own or have permission to test.</p>
          </div>
        </div>
      </div>

      <div style={{ borderTop: '1px solid #2a2a45', padding: '20px 24px', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 8 }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', width: '100%', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
          <span style={{ color: '#8888aa', fontSize: 12, fontFamily: 'monospace' }}>© 2024 SecureMinds Blog. Built for the security community.</span>
          <span style={{ color: '#c8ff00', fontSize: 12, fontFamily: 'monospace' }}>hack ethically. learn constantly. share knowledge.</span>
        </div>
      </div>
    </footer>
  )
}
