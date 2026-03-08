import Link from 'next/link'
import type { Metadata } from 'next'
import Footer from '../components/Footer'

export const metadata: Metadata = {
  title: 'About — KM Insights MarTech Agency Nairobi',
  description: 'KM Insights is a performance-driven MarTech agency based in Nairobi, Kenya. We help SMEs and corporates turn data into strategic decisions.',
}

const values = [
  { icon: '⚡', title: 'Speed to Insight', desc: 'We deliver clarity in weeks, not months. Quick wins matter as much as long-term infrastructure.' },
  { icon: '🎯', title: 'Decision Impact', desc: 'Every dashboard and report is built to drive a specific decision — not just to look good in a slide.' },
  { icon: '🔍', title: 'Radical Clarity', desc: 'No jargon. No complexity theatre. Just clear, honest insight that anyone in the room can understand.' },
  { icon: '🤝', title: 'True Partnership', desc: 'We grow when you grow. Your success is our business model — not just a line in our pitch deck.' },
]

const team = [
  { initials: 'KM', title: 'Founder & CEO', sub: 'KM Insights', desc: 'Strategy, Business Development & Client Relations', grad: 'linear-gradient(135deg,#4f6ef7,#7c3aed)' },
  { initials: 'DA', title: 'Lead Data Analyst', sub: 'Analytics Team', desc: 'Power BI, Data Modelling & Dashboard Architecture', grad: 'linear-gradient(135deg,#10d98a,#06b6d4)', col: '#10d98a' },
  { initials: 'MS', title: 'MarTech Strategist', sub: 'Strategy Team', desc: 'CRM, Automation & Marketing Stack Implementation', grad: 'linear-gradient(135deg,#f43f8e,#f97316)', col: '#f43f8e' },
  { initials: 'CD', title: 'Creative Director', sub: 'Creative Team', desc: 'Executive Presentations, Brand & Visual Communication', grad: 'linear-gradient(135deg,#f97316,#facc15)', col: '#f97316' },
]

export default function About() {
  return (
    <main>
      <section style={{ padding: '140px 48px 80px', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', width: '600px', height: '600px', borderRadius: '50%', background: 'rgba(79,110,247,0.08)', filter: 'blur(80px)', top: '-100px', right: '-100px', pointerEvents: 'none' }} />

        {/* ABOUT GRID */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px', alignItems: 'center', marginBottom: '80px' }}>
          <div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', fontSize: '11px', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#4f6ef7', marginBottom: '20px' }}>
              <span style={{ width: '24px', height: '2px', background: '#4f6ef7', display: 'inline-block' }} />About KM Insights
            </div>
            <h1 style={{ fontSize: 'clamp(40px,5vw,68px)', fontWeight: 900, letterSpacing: '-0.04em', lineHeight: 1.05, marginBottom: '20px' }}>
              We Make Data <span className="font-serif-italic" style={{ color: '#4f6ef7' }}>Work</span> For Business
            </h1>
            <p style={{ fontSize: '17px', lineHeight: 1.75, color: 'rgba(240,239,234,0.45)', marginBottom: '16px' }}>
              KM Insights was built on a simple but powerful belief: most Kenyan businesses are sitting on a goldmine of data — and have no idea how to use it.
            </p>
            <p style={{ fontSize: '17px', lineHeight: 1.75, color: 'rgba(240,239,234,0.45)', marginBottom: '16px' }}>
              We&apos;re a performance-driven MarTech agency based in Nairobi, serving SMEs, startups, and corporate organisations across Kenya and the region. We specialize in turning complex, unstructured data into clear dashboards, sharp strategies, and compelling executive narratives.
            </p>
            <p style={{ fontSize: '17px', lineHeight: 1.75, color: 'rgba(240,239,234,0.45)', marginBottom: '32px' }}>
              Think of us as the data team you never had — technical enough to build enterprise-grade systems, human enough to explain them to anyone in the room.
            </p>
            <Link href="/contact" style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', background: '#4f6ef7', color: '#fff', padding: '14px 32px', borderRadius: '100px', fontSize: '14px', fontWeight: 700, textDecoration: 'none' }}>
              Work With Us →
            </Link>
          </div>

          <div style={{ background: '#12121f', borderRadius: '24px', border: '1px solid rgba(255,255,255,0.07)', padding: '48px', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', bottom: '-20px', right: '-10px', fontSize: '160px', fontWeight: 900, color: 'rgba(79,110,247,0.04)', letterSpacing: '-0.05em', lineHeight: 1, userSelect: 'none' }}>KM</div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', position: 'relative', zIndex: 1 }}>
              {values.map(v => (
                <div key={v.title} style={{ background: 'rgba(79,110,247,0.06)', border: '1px solid rgba(79,110,247,0.15)', borderRadius: '14px', padding: '24px' }}>
                  <div style={{ fontSize: '24px', marginBottom: '12px' }}>{v.icon}</div>
                  <h4 style={{ fontSize: '15px', fontWeight: 800, marginBottom: '6px' }}>{v.title}</h4>
                  <p style={{ fontSize: '13px', color: 'rgba(240,239,234,0.45)', lineHeight: 1.6 }}>{v.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* TEAM */}
        <div style={{ paddingTop: '80px', borderTop: '1px solid rgba(255,255,255,0.07)' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', fontSize: '11px', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#4f6ef7', marginBottom: '20px' }}>
            <span style={{ width: '24px', height: '2px', background: '#4f6ef7', display: 'inline-block' }} />Our Team
          </div>
          <h2 style={{ fontSize: 'clamp(36px,4vw,56px)', fontWeight: 900, letterSpacing: '-0.03em', marginBottom: '48px' }}>
            The People Behind <span className="font-serif-italic" style={{ color: '#4f6ef7' }}>KM Insights</span>
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '20px' }}>
            {team.map(t => (
              <div key={t.title} style={{ background: '#12121f', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.07)', padding: '32px 24px', textAlign: 'center' }}>
                <div style={{ width: '72px', height: '72px', borderRadius: '50%', background: t.grad, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '24px', fontWeight: 700, margin: '0 auto 16px' }}>{t.initials}</div>
                <h3 style={{ fontSize: '16px', fontWeight: 800, marginBottom: '4px' }}>{t.title}</h3>
                <p style={{ fontSize: '12px', fontWeight: 600, color: t.col || '#4f6ef7', marginBottom: '8px' }}>{t.sub}</p>
                <p style={{ fontSize: '13px', color: 'rgba(240,239,234,0.45)' }}>{t.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </main>
  )
}
