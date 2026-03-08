'use client'
import Link from 'next/link'
import Footer from './components/Footer'

const services = [
  { icon: '📊', title: 'Business Intelligence & Analytics', desc: 'Power BI dashboards, KPI tracking, sales & financial analytics. Transform scattered data into clear, interactive insight your team actually uses.', tags: ['Power BI', 'KPI Tracking', 'Revenue Analysis', 'BI Dashboards'] },
  { icon: '🎯', title: 'Marketing Automation & CRM', desc: 'Set up, automate, and optimize your marketing stack. From email sequences to lead nurturing — we make your tools work harder so you don\'t have to.', tags: ['HubSpot', 'Automation', 'Lead Nurturing', 'CRM Setup'] },
  { icon: '📈', title: 'Performance & Growth Analytics', desc: 'Pricing analysis, margin tracking, and process optimization. We identify where revenue leaks — and plug them with data-driven precision.', tags: ['Pricing Analysis', 'Margin Tracking', 'Growth Strategy'] },
  { icon: '🖥️', title: 'Executive Presentations', desc: 'Investor pitch decks, board reports, strategy presentations. We bridge the gap between complex data and compelling executive storytelling.', tags: ['Pitch Decks', 'Board Reports', 'PowerPoint', 'Strategy Docs'] },
  { icon: '🔍', title: 'Market & Competitor Research', desc: 'Deep-dive market analysis, competitor benchmarking, and audience intelligence. Know exactly where you stand — and where the opportunity is.', tags: ['Market Analysis', 'Competitor Intel', 'Audience Research'] },
  { icon: '🤝', title: 'B2B Data & Analytics Outsourcing', desc: 'We serve as the technical analytics backbone for marketing agencies. Outsource the data-heavy work to us — we deliver, you take the credit.', tags: ['Agency Partner', 'White-Label', 'CDP', 'Data Integration'] },
]

const stats = [
  { num: '20–50%', label: 'Better results in weeks, not months' },
  { num: '6+', label: 'Core MarTech service lines' },
  { num: 'SME & Corp', label: 'Serving both markets from day one' },
]

const process = [
  { num: '01', icon: '🔭', title: 'Discovery & Audit', desc: 'We deep-dive into your current tools, data, and pain points. A free 30-minute call tells us everything we need.' },
  { num: '02', icon: '🗺️', title: 'Strategy & Roadmap', desc: 'We design a tailored MarTech roadmap — prioritizing quick wins alongside long-term infrastructure.' },
  { num: '03', icon: '⚙️', title: 'Build & Implement', desc: 'Dashboards, automations, and systems are built, tested, and handed over — with your team fully trained.' },
  { num: '04', icon: '📈', title: 'Measure & Optimize', desc: 'We track performance, refine the system, and report results in clear language leadership understands.' },
]

const industries = [
  { icon: '🏢', title: 'SMEs & Startups', desc: 'Affordable packages designed to deliver enterprise-grade insights at startup-friendly prices.' },
  { icon: '🏦', title: 'Financial Services', desc: 'Data governance, risk dashboards, and performance reporting for banks, SACCOs, and fintechs.' },
  { icon: '🛍️', title: 'Retail & eCommerce', desc: 'Customer analytics, inventory tracking, and sales performance dashboards for retail brands.' },
  { icon: '🏥', title: 'Healthcare', desc: 'Patient data insights, operational efficiency reporting, and compliance-ready dashboards.' },
  { icon: '📡', title: 'Marketing Agencies', desc: 'White-label analytics and data services. We handle the technical heavy lifting — you take the win.' },
  { icon: '🌍', title: 'NGOs & Impact Orgs', desc: 'Impact measurement, donor reporting, and programme analytics for mission-driven organisations.' },
]

const testimonials = [
  { quote: 'KM Insights turned three months of messy spreadsheets into a dashboard our entire leadership team checks every morning. We finally know what\'s happening in the business.', name: 'James M.', role: 'CEO, Retail SME — Nairobi', initials: 'JM' },
  { quote: 'The pitch deck they built us got us into three investor meetings we\'d been chasing for months. They understand data AND storytelling — rare combination.', name: 'Amina W.', role: 'Co-Founder, Tech Startup — Nairobi', initials: 'AW' },
  { quote: 'We outsource all our analytics to KM Insights. They\'re essentially our data team — fast, reliable, and they communicate clearly with non-technical clients.', name: 'David K.', role: 'Director, Digital Agency — Nairobi', initials: 'DK' },
]

const clients = ['SMEs & Startups', 'Corporate Kenya', 'Marketing Agencies', 'Financial Services', 'Retail & eCommerce', 'Healthcare', 'Tech Companies', 'NGOs & Impact Orgs']

export default function Home() {
  return (
    <main>
      {/* HERO */}
      <section style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '120px 48px 80px', position: 'relative', overflow: 'hidden' }}>
        <div className="grid-bg" style={{ position: 'absolute', inset: 0 }} />
        <div style={{ position: 'absolute', width: '600px', height: '600px', borderRadius: '50%', background: 'rgba(79,110,247,0.12)', filter: 'blur(80px)', top: '-100px', right: '-100px', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', width: '400px', height: '400px', borderRadius: '50%', background: 'rgba(124,58,237,0.1)', filter: 'blur(80px)', bottom: 0, left: '-100px', pointerEvents: 'none' }} />

        <div style={{ position: 'relative', zIndex: 1, maxWidth: '900px' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(79,110,247,0.12)', border: '1px solid rgba(79,110,247,0.3)', borderRadius: '100px', padding: '6px 16px', fontSize: '12px', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#4f6ef7', marginBottom: '32px' }}>
            <span className="pulse-dot" style={{ width: '6px', height: '6px', background: '#10d98a', borderRadius: '50%', display: 'inline-block' }} />
            Kenya&apos;s Performance-Driven MarTech Agency
          </div>

          <h1 style={{ fontSize: 'clamp(52px,7vw,96px)', fontWeight: 900, lineHeight: 0.95, letterSpacing: '-0.04em', marginBottom: '28px' }}>
            Turn Data Into<br />
            <span className="font-serif-italic gradient-text">Strategic Advantage</span>
          </h1>

          <p style={{ fontSize: '18px', lineHeight: 1.7, color: 'rgba(240,239,234,0.45)', maxWidth: '580px', marginBottom: '48px' }}>
            KM Insights helps SMEs and corporates make faster, smarter, and more profitable decisions — through powerful analytics, intelligent automation, and executive-grade reporting.
          </p>

          <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
            <Link href="/contact" style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', background: '#4f6ef7', color: '#fff', padding: '14px 32px', borderRadius: '100px', fontSize: '14px', fontWeight: 700, textDecoration: 'none' }}>
              Book a Discovery Call <span>→</span>
            </Link>
            <Link href="/services" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: '#f0efea', padding: '14px 28px', borderRadius: '100px', fontSize: '14px', fontWeight: 600, border: '1px solid rgba(255,255,255,0.07)', textDecoration: 'none' }}>
              Explore Services
            </Link>
          </div>

          <div style={{ display: 'flex', gap: '48px', marginTop: '72px', paddingTop: '40px', borderTop: '1px solid rgba(255,255,255,0.07)', flexWrap: 'wrap' }}>
            {stats.map(s => (
              <div key={s.num}>
                <div style={{ fontSize: '36px', fontWeight: 900, letterSpacing: '-0.03em', color: '#f0efea' }}>{s.num}</div>
                <div style={{ fontSize: '13px', color: 'rgba(240,239,234,0.45)', marginTop: '4px', fontWeight: 500 }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LOGO STRIP */}
      <div style={{ padding: '48px', borderTop: '1px solid rgba(255,255,255,0.07)', borderBottom: '1px solid rgba(255,255,255,0.07)', background: '#0e0e1a', overflow: 'hidden' }}>
        <p style={{ textAlign: 'center', fontSize: '11px', fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'rgba(240,239,234,0.35)', marginBottom: '32px' }}>Trusted by forward-thinking businesses</p>
        <div style={{ overflow: 'hidden' }}>
          <div className="marquee-track" style={{ display: 'flex', gap: '64px', width: 'max-content' }}>
            {[...clients, ...clients].map((c, i) => (
              <span key={i} style={{ fontSize: '15px', fontWeight: 700, color: 'rgba(240,239,234,0.2)', whiteSpace: 'nowrap' }}>{c}</span>
            ))}
          </div>
        </div>
      </div>

      {/* SERVICES */}
      <section style={{ padding: '100px 48px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px', alignItems: 'end', marginBottom: '64px' }}>
          <div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', fontSize: '11px', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#4f6ef7', marginBottom: '20px' }}>
              <span style={{ width: '24px', height: '2px', background: '#4f6ef7', display: 'inline-block' }} />
              What We Do
            </div>
            <h2 style={{ fontSize: 'clamp(36px,4vw,56px)', fontWeight: 900, letterSpacing: '-0.03em', lineHeight: 1.05 }}>
              A Full-Stack <span className="font-serif-italic" style={{ color: '#4f6ef7' }}>MarTech</span> Partner
            </h2>
          </div>
          <p style={{ fontSize: '17px', lineHeight: 1.7, color: 'rgba(240,239,234,0.45)' }}>
            We don&apos;t just deliver reports. We build the systems, dashboards, and strategies that help leadership teams act with confidence.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '2px', background: 'rgba(255,255,255,0.07)', borderRadius: '20px', overflow: 'hidden' }}>
          {services.map(s => (
            <div key={s.title} style={{ background: '#12121f', padding: '40px 36px', transition: 'background 0.3s', cursor: 'pointer' }}
              onMouseEnter={e => (e.currentTarget.style.background = '#16162a')}
              onMouseLeave={e => (e.currentTarget.style.background = '#12121f')}>
              <div style={{ width: '48px', height: '48px', borderRadius: '14px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '22px', marginBottom: '24px', background: 'rgba(79,110,247,0.1)', border: '1px solid rgba(79,110,247,0.2)' }}>{s.icon}</div>
              <h3 style={{ fontSize: '18px', fontWeight: 800, letterSpacing: '-0.02em', marginBottom: '12px' }}>{s.title}</h3>
              <p style={{ fontSize: '14px', lineHeight: 1.7, color: 'rgba(240,239,234,0.45)', marginBottom: '20px' }}>{s.desc}</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                {s.tags.map(t => (
                  <span key={t} style={{ fontSize: '10px', fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase', padding: '4px 10px', borderRadius: '100px', background: 'rgba(255,255,255,0.05)', color: 'rgba(240,239,234,0.5)', border: '1px solid rgba(255,255,255,0.07)' }}>{t}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* DASHBOARD FEATURE */}
      <section style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px', alignItems: 'center', padding: '100px 48px', borderTop: '1px solid rgba(255,255,255,0.07)' }}>
        <div style={{ background: '#12121f', borderRadius: '24px', border: '1px solid rgba(255,255,255,0.07)', padding: '40px', minHeight: '420px', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg,rgba(79,110,247,0.05),rgba(124,58,237,0.05))' }} />
          <div style={{ background: 'rgba(0,0,0,0.4)', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.07)', padding: '20px', marginBottom: '16px', position: 'relative', zIndex: 1 }}>
            <p style={{ fontSize: '11px', color: 'rgba(240,239,234,0.45)', marginBottom: '16px', fontWeight: 600, letterSpacing: '0.06em' }}>REVENUE DASHBOARD — Q1 2025</p>
            <div style={{ display: 'flex', gap: '12px', marginBottom: '12px' }}>
              {[['bar-blue bar-animate', 3], ['bar-green bar-animate', 2], ['bar-pink bar-animate', 1.5]].map(([cls, flex], i) => (
                <div key={i} className={cls as string} style={{ flex: flex as number, height: '8px', borderRadius: '4px', background: 'rgba(255,255,255,0.08)', position: 'relative', overflow: 'hidden' }} />
              ))}
            </div>
            {[['Monthly Revenue', '+34.2%'], ['Lead Conversion', '+18.7%'], ['Cost per Acquisition', '−22.1%'], ['Profit Margin', '+41.0%']].map(([label, val]) => (
              <div key={label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
                <span style={{ fontSize: '12px', color: 'rgba(240,239,234,0.45)' }}>{label}</span>
                <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '13px', fontWeight: 500, color: '#10d98a' }}>{val}</span>
              </div>
            ))}
          </div>
          <p style={{ fontSize: '13px', fontWeight: 700, letterSpacing: '0.05em', color: 'rgba(240,239,234,0.45)', marginBottom: '8px', position: 'relative', zIndex: 1 }}>Live Power BI Dashboard</p>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: 'rgba(16,217,138,0.1)', border: '1px solid rgba(16,217,138,0.2)', borderRadius: '100px', padding: '5px 12px', fontSize: '11px', fontWeight: 600, color: '#10d98a', position: 'relative', zIndex: 1 }}>
            ● Real-time data sync active
          </div>
        </div>
        <div>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', fontSize: '11px', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#4f6ef7', marginBottom: '20px' }}>
            <span style={{ width: '24px', height: '2px', background: '#4f6ef7', display: 'inline-block' }} />Business Intelligence
          </div>
          <h2 style={{ fontSize: 'clamp(32px,3.5vw,48px)', fontWeight: 900, letterSpacing: '-0.03em', lineHeight: 1.1, marginBottom: '20px' }}>
            Dashboards That <span className="font-serif-italic" style={{ color: '#4f6ef7' }}>Drive</span> Decisions
          </h2>
          <p style={{ fontSize: '16px', lineHeight: 1.75, color: 'rgba(240,239,234,0.45)', marginBottom: '32px' }}>
            Most companies have data. Few have clarity. We build Power BI dashboards that give CEOs and finance teams instant visibility into what&apos;s working — and what isn&apos;t.
          </p>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '14px', marginBottom: '36px' }}>
            {['Custom KPI dashboards built for your specific business model', 'Real-time data connections across your existing tools', 'Executive-ready visuals that require zero technical knowledge to read', 'Ongoing support and iteration as your business grows'].map(item => (
              <li key={item} style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', fontSize: '14px', lineHeight: 1.6, color: 'rgba(240,239,234,0.45)' }}>
                <span style={{ width: '20px', height: '20px', borderRadius: '50%', background: 'rgba(16,217,138,0.15)', color: '#10d98a', fontSize: '11px', fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: '2px' }}>✓</span>
                {item}
              </li>
            ))}
          </ul>
          <Link href="/contact" style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', background: '#4f6ef7', color: '#fff', padding: '14px 32px', borderRadius: '100px', fontSize: '14px', fontWeight: 700, textDecoration: 'none' }}>
            Get Your Dashboard Built →
          </Link>
        </div>
      </section>

      {/* PROCESS */}
      <section style={{ padding: '100px 48px', borderTop: '1px solid rgba(255,255,255,0.07)', background: '#0e0e1a' }}>
        <div style={{ maxWidth: '600px', marginBottom: '56px' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', fontSize: '11px', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#4f6ef7', marginBottom: '20px' }}>
            <span style={{ width: '24px', height: '2px', background: '#4f6ef7', display: 'inline-block' }} />How We Work
          </div>
          <h2 style={{ fontSize: 'clamp(36px,4vw,56px)', fontWeight: 900, letterSpacing: '-0.03em', lineHeight: 1.05 }}>
            From <span className="font-serif-italic" style={{ color: '#4f6ef7' }}>Discovery</span> to Impact
          </h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '2px', background: 'rgba(255,255,255,0.07)', borderRadius: '20px', overflow: 'hidden' }}>
          {process.map(p => (
            <div key={p.num} style={{ background: '#12121f', padding: '40px 32px' }}>
              <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '11px', fontWeight: 500, color: '#4f6ef7', letterSpacing: '0.1em', marginBottom: '20px' }}>{p.num} / {p.title.split(' ')[0]}</div>
              <div style={{ fontSize: '28px', marginBottom: '16px' }}>{p.icon}</div>
              <h3 style={{ fontSize: '17px', fontWeight: 800, letterSpacing: '-0.02em', marginBottom: '10px' }}>{p.title}</h3>
              <p style={{ fontSize: '13px', lineHeight: 1.7, color: 'rgba(240,239,234,0.45)' }}>{p.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* INDUSTRIES */}
      <section style={{ padding: '100px 48px', borderTop: '1px solid rgba(255,255,255,0.07)' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', fontSize: '11px', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#4f6ef7', marginBottom: '20px' }}>
          <span style={{ width: '24px', height: '2px', background: '#4f6ef7', display: 'inline-block' }} />Industries We Serve
        </div>
        <h2 style={{ fontSize: 'clamp(36px,4vw,56px)', fontWeight: 900, letterSpacing: '-0.03em', lineHeight: 1.05, marginBottom: '56px' }}>
          Built for <span className="font-serif-italic" style={{ color: '#4f6ef7' }}>Every</span> Sector
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '16px' }}>
          {industries.map(ind => (
            <div key={ind.title} style={{ background: '#12121f', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.07)', padding: '32px', display: 'flex', flexDirection: 'column', gap: '16px', cursor: 'pointer', transition: 'all 0.25s' }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(79,110,247,0.3)'; e.currentTarget.style.background = '#14142a'; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)'; e.currentTarget.style.background = '#12121f'; }}>
              <div style={{ fontSize: '32px' }}>{ind.icon}</div>
              <h3 style={{ fontSize: '17px', fontWeight: 800, letterSpacing: '-0.02em' }}>{ind.title}</h3>
              <p style={{ fontSize: '13px', color: 'rgba(240,239,234,0.45)', lineHeight: 1.6 }}>{ind.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section style={{ padding: '100px 48px', borderTop: '1px solid rgba(255,255,255,0.07)', background: '#0e0e1a' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', fontSize: '11px', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#4f6ef7', marginBottom: '20px' }}>
          <span style={{ width: '24px', height: '2px', background: '#4f6ef7', display: 'inline-block' }} />Client Voices
        </div>
        <h2 style={{ fontSize: 'clamp(36px,4vw,56px)', fontWeight: 900, letterSpacing: '-0.03em', marginBottom: '56px' }}>
          What Our <span className="font-serif-italic" style={{ color: '#4f6ef7' }}>Partners</span> Say
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '20px' }}>
          {testimonials.map(t => (
            <div key={t.name} style={{ background: '#12121f', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.07)', padding: '32px' }}>
              <p style={{ fontFamily: 'Instrument Serif, serif', fontSize: '17px', fontStyle: 'italic', lineHeight: 1.6, color: '#f0efea', marginBottom: '24px' }}>&ldquo;{t.quote}&rdquo;</p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'linear-gradient(135deg,#4f6ef7,#7c3aed)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '14px', fontWeight: 700 }}>{t.initials}</div>
                <div>
                  <div style={{ fontSize: '14px', fontWeight: 700 }}>{t.name}</div>
                  <div style={{ fontSize: '12px', color: 'rgba(240,239,234,0.45)' }}>{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: '100px 48px', borderTop: '1px solid rgba(255,255,255,0.07)', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 60% 60% at 50% 50%,rgba(79,110,247,0.08),transparent)' }} />
        <h2 style={{ fontSize: 'clamp(40px,5vw,72px)', fontWeight: 900, letterSpacing: '-0.04em', lineHeight: 1.05, marginBottom: '20px', position: 'relative', zIndex: 1 }}>
          Ready to Turn Your Data Into <span className="font-serif-italic" style={{ color: '#4f6ef7' }}>Revenue</span>?
        </h2>
        <p style={{ fontSize: '18px', color: 'rgba(240,239,234,0.45)', maxWidth: '500px', margin: '0 auto 40px', position: 'relative', zIndex: 1 }}>
          Book a free 30-minute discovery call. No pressure — just an honest look at what&apos;s possible.
        </p>
        <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', position: 'relative', zIndex: 1 }}>
          <Link href="/contact" style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', background: '#4f6ef7', color: '#fff', padding: '14px 32px', borderRadius: '100px', fontSize: '14px', fontWeight: 700, textDecoration: 'none' }}>
            Book Discovery Call →
          </Link>
          <Link href="/services" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: '#f0efea', padding: '14px 28px', borderRadius: '100px', fontSize: '14px', fontWeight: 600, border: '1px solid rgba(255,255,255,0.07)', textDecoration: 'none' }}>
            View All Services
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  )
}
