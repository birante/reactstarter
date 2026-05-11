import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'

const features = [
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
      </svg>
    ),
    title: 'Lightning fast',
    body: 'Built on Vite for instant HMR and optimized production builds out of the box.',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
    title: 'Secure by default',
    body: 'Security best-practices applied from the start — no surprises in production.',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </svg>
    ),
    title: 'Works everywhere',
    body: 'Responsive and accessible layouts that look great on any device or screen size.',
  },
]

function FeatureCard({ icon, title, body }) {
  return (
    <Card className="transition-shadow duration-200 hover:shadow-md">
      <CardHeader>
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center mb-2"
          style={{ background: '#E8F0FE', color: '#1A73E8' }}
        >
          {icon}
        </div>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{body}</CardDescription>
      </CardHeader>
    </Card>
  )
}

function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="py-24 px-6 text-center max-w-3xl mx-auto">
        <div
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium mb-8"
          style={{ background: '#E8F0FE', color: '#1A73E8', border: '1px solid #C5D9FB' }}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#1A73E8]" />
          Now in beta — try it free
        </div>

        <h1
          className="text-5xl font-normal leading-tight mb-6"
          style={{ color: '#202124', fontFamily: "'Google Sans', 'Roboto', sans-serif", letterSpacing: '-0.5px' }}
        >
          Build products people{' '}
          <span style={{ color: '#1A73E8' }}>actually love</span>
        </h1>

        <p className="text-lg leading-relaxed mb-10 max-w-xl mx-auto" style={{ color: '#5F6368' }}>
          A minimal, well-structured React starter following Material Design principles. Ship faster without sacrificing quality.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          {/* <Link
            to="/contact"
            className="px-7 py-3 rounded-full text-sm font-medium text-white no-underline transition-all duration-150 hover:shadow-lg active:scale-95"
            style={{ background: '#1A73E8' }}
          >
            Get started for free
          </Link> */}
          <Button> Get started for free</Button>
          <Link
            to="/about"
            className="px-7 py-3 rounded-full text-sm font-medium no-underline transition-colors duration-150 hover:bg-[#F8F9FA]"
            style={{ color: '#1A73E8', border: '1px solid #DADCE0' }}
          >
            Learn more
          </Link>
        </div>
      </section>

      {/* Divider */}
      <div className="max-w-5xl mx-auto px-6">
        <div style={{ borderTop: '1px solid #DADCE0' }} />
      </div>

      {/* Features */}
      <section className="py-20 px-6 max-w-5xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-3xl font-normal mb-3" style={{ color: '#202124', fontFamily: "'Google Sans', 'Roboto', sans-serif" }}>
            Everything you need
          </h2>
          <p className="text-base" style={{ color: '#5F6368' }}>
            Thoughtfully designed to get you from zero to production quickly.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((f) => (
            <FeatureCard key={f.title} {...f} />
          ))}
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-20 px-6 max-w-5xl mx-auto pb-24">
        <div
          className="rounded-3xl p-10 text-center"
          style={{ background: 'linear-gradient(135deg, #E8F0FE 0%, #F3E8FD 100%)', border: '1px solid #C5D9FB' }}
        >
          <h2 className="text-2xl font-normal mb-3" style={{ color: '#202124', fontFamily: "'Google Sans', 'Roboto', sans-serif" }}>
            Ready to get started?
          </h2>
          <p className="text-base mb-8" style={{ color: '#5F6368' }}>
            Join thousands of developers already building with MyApp.
          </p>
          <Link
            to="/contact"
            className="inline-block px-8 py-3 rounded-full text-sm font-medium text-white no-underline transition-all duration-150 hover:shadow-lg active:scale-95"
            style={{ background: '#1A73E8' }}
          >
            Start building today
          </Link>
        </div>
      </section>
    </div>
  )
}

export default Home
