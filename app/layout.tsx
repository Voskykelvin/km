import type { Metadata } from 'next'
import './globals.css'
import Nav from './components/Nav'

export const metadata: Metadata = {
  title: 'KM Insights — Performance-Driven MarTech Agency',
  description: 'KM Insights helps SMEs and corporates turn data into strategic advantage. Power BI dashboards, marketing automation, executive presentations, and full-stack MarTech consulting — based in Nairobi, Kenya.',
  keywords: 'MarTech agency Nairobi, Power BI Kenya, marketing automation Kenya, business intelligence Kenya, data analytics Nairobi',
  openGraph: {
    title: 'KM Insights — Performance-Driven MarTech Agency',
    description: 'Turn data into strategic advantage. Kenya\'s leading MarTech consulting agency.',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="noise">
        <Nav />
        {children}
      </body>
    </html>
  )
}
