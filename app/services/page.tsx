import Link from 'next/link'
import type { Metadata } from 'next'
import Footer from '../components/Footer'

export const metadata: Metadata = {
  title: 'Services — KM Insights MarTech Agency',
  description: 'Power BI dashboards, marketing automation, executive presentations, market research, and B2B analytics outsourcing. Full MarTech services for SMEs and corporates in Kenya.',
}

const services = [
  {
    num: '01', icon: '📊',
    title: 'Business Intelligence & Data Analytics',
    desc: 'We build Power BI dashboards, KPI frameworks, and financial analytics that give leadership teams instant clarity on performance, profitability, and growth opportunity.',
    sme: 'KES 40K – 180K', corp: 'KES 120K – 450K',
    tags: ['Power BI Dashboards', 'KPI Tracking', 'Sales Analytics', 'Financial Reporting', 'Revenue Analysis'],
    features: ['Custom Power BI dashboard development', 'KPI tracking & performance reporting', 'Sales, operations & financial analytics', 'Revenue and cost analysis', 'Monthly retainer reporting support'],
  },
  {
    num: '02', icon: '🎯',
    title: 'Marketing Automation & CRM',
    desc: 'We set up and configure your CRM, build automated email sequences, implement lead scoring, and orchestrate multi-channel campaigns — so your pipeline runs on autopilot.',
    sme: 'KES 45K – 120K', corp: 'KES 200K – 450K',
    tags: ['CRM Setup', 'HubSpot', 'Email Automation', 'Lead Scoring', 'Pipeline Management'],
    features: ['Full CRM setup and pipeline configuration', 'Email automation sequence development', 'Lead scoring and qualification frameworks', 'Multi-channel campaign orchestration', 'Performance tracking and analytics'],
  },
  {
    num: '03', icon: '🖥️',
    title: 'Executive Presentations & Reporting',
    desc: 'World-class investor pitch decks, board strategy reports, and business proposals. We combine data analysis with executive storytelling — because numbers alone don\'t close deals.',
    sme: 'KES 30K – 70K', corp: 'KES 100K – 220K',
    tags: ['Pitch Decks', 'Board Reports', 'Strategy Decks', 'Business Proposals'],
    features: ['Executive PowerPoint presentations', 'Investor pitch decks', 'Strategy & board reports', 'Business proposals', 'Data-driven narrative design'],
  },
  {
    num: '04', icon: '🔍',
    title: 'Market & Competitor Research',
    desc: 'Deep-dive market analysis, competitor benchmarking, and consumer intelligence reports. Know your landscape, understand your customers, and find the gaps your competitors are missing.',
    sme: 'KES 50K – 150K', corp: 'KES 200K – 500K',
    tags: ['Market Analysis', 'Competitor Intel', 'Audience Segmentation', 'TAM/SAM/SOM'],
    features: ['Industry landscape analysis', 'Competitor benchmarking reports', 'Customer persona development', 'Market sizing (TAM/SAM/SOM)', 'Strategic opportunity mapping'],
  },
  {
    num: '05', icon: '📈',
    title: 'Performance & Growth Analytics',
    desc: 'Pricing analysis, margin tracking, and process optimization. We identify where revenue leaks — and plug them with data-driven precision.',
    sme: 'KES 60K – 150K', corp: 'KES 250K – 600K',
    tags: ['Pricing Analysis', 'Margin Tracking', 'Process Optimization', 'Growth Strategy'],
    features: ['Pricing analysis & margin tracking', 'Process optimization consulting', 'Business insights for decision-making', 'Remote reporting support', 'Quarterly performance reviews'],
  },
  {
    num: '06', icon: '🤝',
    title: 'B2B Analytics Outsourcing',
    desc: 'We serve as the technical analytics partner for marketing agencies and digital firms. Outsource your data-heavy work to us on a white-label basis — fast turnaround, enterprise-grade quality.',
    sme: 'KES 45K/mo', corp: 'KES 350K–600K/mo',
    tags: ['White-Label', 'CDP', 'Data Integration', 'Agency Partner'],
    features: ['White-label dashboard development', 'Customer data platform (CDP) setup', 'Data integration & transformation', 'Ongoing managed analytics service', 'Agency SLA with fast turnaround'],
  },
]

export default function Services() {
  return (
    <main>
      <section style={{ padding: '140px 48px 80px' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', fontSize: '11px', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#4f6ef7', marginBottom: '20px' }}>
          <span style={{ width: '24px', height: '2px', background: '#4f6ef7', display: 'inline-block' }} />Our Services
        </div>
        <h1 style={{ fontSize: 'clamp(48px,6vw,80px)', fontWeight: 900, letterSpacing: '-0.04em', lineHeight: 1.0, maxWidth: '700px', marginBottom: '20px' }}>
          Everything Your Business Needs to <span className="font-serif-italic" style={{ color: '#4f6ef7' }}>Grow with Data</span>
        </h1>
        <p style={{ fontSize: '17px', color: 'rgba(240,239,234,0.45)', maxWidth: '560px', lineHeight: 1.7, marginBottom: '72px' }}>
          From raw numbers to boardroom-ready strategy — KM Insights covers the full MarTech spectrum.
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '2px', background: 'rgba(255,255,255,0.07)', borderRadius: '20px', overflow: 'hidden' }}>
          {services.map(s => (
            <div key={s.num} style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', background: '#12121f', padding: '48px', gap: '48px' }}>
              <div>
                <div style={{ fontSize: '40px', marginBottom: '16px' }}>{s.icon}</div>
                <h2 style={{ fontSize: '22px', fontWeight: 800, letterSpacing: '-0.02em', marginBottom: '8px' }}>{s.title}</h2>
                <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '12px', color: '#4f6ef7', marginBottom: '16px' }}>Service {s.num}</div>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {s.features.map(f => (
                    <li key={f} style={{ fontSize: '13px', color: 'rgba(240,239,234,0.45)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span style={{ color: '#4f6ef7', fontWeight: 700 }}>→</span>{f}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p style={{ fontSize: '15px', color: 'rgba(240,239,234,0.45)', lineHeight: 1.75, marginBottom: '24px' }}>{s.desc}</p>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '24px' }}>
                  <div style={{ background: 'rgba(79,110,247,0.06)', border: '1px solid rgba(79,110,247,0.15)', borderRadius: '10px', padding: '16px' }}>
                    <div style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'rgba(240,239,234,0.35)', marginBottom: '6px' }}>SME Pricing</div>
                    <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '16px', fontWeight: 700 }}>{s.sme}</div>
                  </div>
                  <div style={{ background: 'rgba(79,110,247,0.06)', border: '1px solid rgba(79,110,247,0.15)', borderRadius: '10px', padding: '16px' }}>
                    <div style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'rgba(240,239,234,0.35)', marginBottom: '6px' }}>Corporate Pricing</div>
                    <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '16px', fontWeight: 700 }}>{s.corp}</div>
                  </div>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  {s.tags.map(t => (
                    <span key={t} style={{ fontSize: '10px', fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase', padding: '4px 10px', borderRadius: '100px', background: 'rgba(255,255,255,0.05)', color: 'rgba(240,239,234,0.5)', border: '1px solid rgba(255,255,255,0.07)' }}>{t}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div style={{ marginTop: '80px', textAlign: 'center' }}>
          <h2 style={{ fontSize: '36px', fontWeight: 900, letterSpacing: '-0.03em', marginBottom: '12px' }}>Not sure which service you need?</h2>
          <p style={{ color: 'rgba(240,239,234,0.45)', fontSize: '16px', marginBottom: '32px' }}>Book a free 30-minute discovery call. We&apos;ll figure it out together.</p>
          <Link href="/contact" style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', background: '#4f6ef7', color: '#fff', padding: '14px 32px', borderRadius: '100px', fontSize: '14px', fontWeight: 700, textDecoration: 'none' }}>
            Book Free Discovery Call →
          </Link>
        </div>
      </section>
      <Footer />
    </main>
  )
}
