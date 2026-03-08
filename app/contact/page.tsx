'use client'
import type { Metadata } from 'next'
import Footer from '../components/Footer'

const details = [
  { icon: '📞', label: 'Phone / WhatsApp', val: '+254 700 000 000' },
  { icon: '✉️', label: 'Email', val: 'hello@kminsights.co.ke' },
  { icon: '📍', label: 'Location', val: 'Nairobi, Kenya' },
  { icon: '🕐', label: 'Response Time', val: 'Within 24 hours' },
]

export default function Contact() {
  return (
    <main>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px', alignItems: 'start', padding: '140px 48px 80px', minHeight: '100vh' }}>

        {/* LEFT */}
        <div>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', fontSize: '11px', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#4f6ef7', marginBottom: '20px' }}>
            <span style={{ width: '24px', height: '2px', background: '#4f6ef7', display: 'inline-block' }} />Get In Touch
          </div>
          <h1 style={{ fontSize: 'clamp(40px,4vw,60px)', fontWeight: 900, letterSpacing: '-0.04em', lineHeight: 1.05, marginBottom: '20px' }}>
            Let&apos;s Build Something <span className="font-serif-italic" style={{ color: '#4f6ef7' }}>Powerful</span>
          </h1>
          <p style={{ fontSize: '17px', color: 'rgba(240,239,234,0.45)', lineHeight: 1.7, marginBottom: '48px' }}>
            Book a free 30-minute discovery call. We&apos;ll audit your current setup, identify the biggest opportunities, and tell you exactly how we&apos;d help — no pressure, no pitch.
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {details.map(d => (
              <div key={d.label} style={{ display: 'flex', alignItems: 'center', gap: '16px', padding: '20px', background: '#12121f', borderRadius: '14px', border: '1px solid rgba(255,255,255,0.07)' }}>
                <div style={{ width: '44px', height: '44px', borderRadius: '12px', background: 'rgba(79,110,247,0.1)', border: '1px solid rgba(79,110,247,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '18px', flexShrink: 0 }}>{d.icon}</div>
                <div>
                  <div style={{ fontSize: '11px', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(240,239,234,0.35)', marginBottom: '2px' }}>{d.label}</div>
                  <div style={{ fontSize: '15px', fontWeight: 600 }}>{d.val}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* FORM */}
        <div style={{ background: '#12121f', borderRadius: '24px', border: '1px solid rgba(255,255,255,0.07)', padding: '48px' }}>
          <h2 style={{ fontSize: '24px', fontWeight: 800, letterSpacing: '-0.02em', marginBottom: '32px' }}>Book a Discovery Call</h2>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '20px' }}>
            {['First Name', 'Last Name'].map(label => (
              <div key={label}>
                <label style={{ display: 'block', fontSize: '11px', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(240,239,234,0.35)', marginBottom: '8px' }}>{label}</label>
                <input placeholder={label === 'First Name' ? 'Your name' : 'Your surname'} style={{ width: '100%', background: '#0a0a14', border: '1px solid rgba(255,255,255,0.07)', color: '#f0efea', padding: '12px 16px', borderRadius: '10px', fontFamily: 'Cabinet Grotesk, sans-serif', fontSize: '14px', outline: 'none' }} />
              </div>
            ))}
          </div>
          {[
            { label: 'Email', placeholder: 'you@company.com', type: 'email' },
            { label: 'Company / Organisation', placeholder: 'Your company name', type: 'text' },
          ].map(f => (
            <div key={f.label} style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', fontSize: '11px', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(240,239,234,0.35)', marginBottom: '8px' }}>{f.label}</label>
              <input type={f.type} placeholder={f.placeholder} style={{ width: '100%', background: '#0a0a14', border: '1px solid rgba(255,255,255,0.07)', color: '#f0efea', padding: '12px 16px', borderRadius: '10px', fontFamily: 'Cabinet Grotesk, sans-serif', fontSize: '14px', outline: 'none' }} />
            </div>
          ))}
          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', fontSize: '11px', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(240,239,234,0.35)', marginBottom: '8px' }}>Service Interest</label>
            <select style={{ width: '100%', background: '#0a0a14', border: '1px solid rgba(255,255,255,0.07)', color: '#f0efea', padding: '12px 16px', borderRadius: '10px', fontFamily: 'Cabinet Grotesk, sans-serif', fontSize: '14px', outline: 'none', appearance: 'none' }}>
              <option value="">What can we help with?</option>
              <option>Business Intelligence & Dashboards</option>
              <option>Marketing Automation & CRM</option>
              <option>Executive Presentations</option>
              <option>Market & Competitor Research</option>
              <option>B2B Analytics Outsourcing</option>
              <option>Full MarTech Strategy</option>
              <option>Not sure — just exploring</option>
            </select>
          </div>
          <div style={{ marginBottom: '28px' }}>
            <label style={{ display: 'block', fontSize: '11px', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(240,239,234,0.35)', marginBottom: '8px' }}>Tell Us About Your Challenge</label>
            <textarea placeholder="What data or marketing challenge are you facing? The more context, the better." style={{ width: '100%', height: '130px', background: '#0a0a14', border: '1px solid rgba(255,255,255,0.07)', color: '#f0efea', padding: '12px 16px', borderRadius: '10px', fontFamily: 'Cabinet Grotesk, sans-serif', fontSize: '14px', outline: 'none', resize: 'none' }} />
          </div>
          <button
            onClick={() => alert('Message sent! We\'ll be in touch within 24 hours. 🔥')}
            style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', background: '#4f6ef7', color: '#fff', padding: '14px 32px', borderRadius: '100px', fontSize: '14px', fontWeight: 700, border: 'none', cursor: 'pointer', fontFamily: 'Cabinet Grotesk, sans-serif' }}>
            Send Message →
          </button>
        </div>
      </div>
      <Footer />
    </main>
  )
}
