'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function Nav() {
  const path = usePathname()

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '0 48px', height: '68px',
      background: 'rgba(8,8,16,0.88)',
      backdropFilter: 'blur(20px)',
      borderBottom: '1px solid rgba(255,255,255,0.07)',
    }}>
      <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none', fontWeight: 900, fontSize: '18px', letterSpacing: '-0.03em', color: '#f0efea' }}>
        <div style={{
          width: '32px', height: '32px', borderRadius: '8px',
          background: 'linear-gradient(135deg,#4f6ef7,#7c3aed)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '13px', fontWeight: 900, color: '#fff',
        }}>KM</div>
        KM Insights
      </Link>

      <ul style={{ display: 'flex', alignItems: 'center', gap: '4px', listStyle: 'none' }}>
        {[['/', 'Home'], ['/services', 'Services'], ['/about', 'About'], ['/contact', 'Contact']].map(([href, label]) => (
          <li key={href}>
            <Link href={href} style={{
              fontSize: '13px', fontWeight: 500,
              color: path === href ? '#f0efea' : 'rgba(240,239,234,0.45)',
              textDecoration: 'none',
              padding: '7px 16px', borderRadius: '100px',
              background: path === href ? 'rgba(255,255,255,0.06)' : 'none',
              transition: 'all 0.2s',
            }}>{label}</Link>
          </li>
        ))}
      </ul>

      <Link href="/contact" style={{
        background: '#4f6ef7', color: '#fff',
        padding: '10px 24px', borderRadius: '100px',
        fontSize: '13px', fontWeight: 700,
        textDecoration: 'none', letterSpacing: '0.01em',
        transition: 'all 0.2s',
      }}>Book a Discovery Call →</Link>
    </nav>
  )
}
