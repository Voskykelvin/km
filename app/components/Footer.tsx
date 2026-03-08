import Link from 'next/link'

export default function Footer() {
  return (
    <footer style={{ background: '#0e0e1a', borderTop: '1px solid rgba(255,255,255,0.07)', padding: '72px 48px 32px' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: '48px', marginBottom: '48px', paddingBottom: '48px', borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '18px', fontWeight: 900, letterSpacing: '-0.03em', marginBottom: '16px' }}>
            <div style={{ width: '28px', height: '28px', borderRadius: '7px', background: 'linear-gradient(135deg,#4f6ef7,#7c3aed)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px', fontWeight: 900, color: '#fff' }}>KM</div>
            KM Insights
          </div>
          <p style={{ fontSize: '14px', color: 'rgba(240,239,234,0.4)', lineHeight: 1.7, marginBottom: '24px', maxWidth: '280px' }}>
            Kenya&apos;s performance-driven MarTech agency. Turning complex data into clear, strategic decisions.
          </p>
          <div style={{ display: 'flex', gap: '10px' }}>
            {['𝕏', 'in', '📷', '▶'].map(s => (
              <a key={s} style={{ width: '36px', height: '36px', borderRadius: '10px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.07)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '14px', cursor: 'pointer', color: '#f0efea', textDecoration: 'none' }}>{s}</a>
            ))}
          </div>
        </div>
        {[
          { title: 'Services', links: [['Services', '/services'], ['Business Intelligence', '/services'], ['Marketing Automation', '/services'], ['Executive Presentations', '/services'], ['Market Research', '/services']] },
          { title: 'Company', links: [['About Us', '/about'], ['Our Team', '/about'], ['Careers', '/contact'], ['Privacy Policy', '/']] },
          { title: 'Contact', links: [['Book a Call', '/contact'], ['hello@kminsights.co.ke', '/contact'], ['Nairobi, Kenya', '/contact']] },
        ].map(col => (
          <div key={col.title}>
            <h4 style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'rgba(240,239,234,0.35)', marginBottom: '20px' }}>{col.title}</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {col.links.map(([label, href]) => (
                <li key={label}><Link href={href} style={{ fontSize: '14px', color: 'rgba(240,239,234,0.4)', textDecoration: 'none' }}>{label}</Link></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <p style={{ fontSize: '12px', color: 'rgba(240,239,234,0.2)' }}>© 2025 KM Insights. All rights reserved. Built with <span style={{ color: '#4f6ef7' }}>♥</span> in Nairobi.</p>
        <p style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '11px', color: 'rgba(240,239,234,0.15)' }}>kminsights.co.ke</p>
      </div>
    </footer>
  )
}
