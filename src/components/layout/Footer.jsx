import { Link } from 'react-router-dom'

const sections = [
  {
    title: 'Product',
    links: [
      { label: 'Home', to: '/' },
      { label: 'About', to: '/about' },
      { label: 'Contact', to: '/contact' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'Privacy', to: '#' },
      { label: 'Terms', to: '#' },
      { label: 'Cookies', to: '#' },
    ],
  },
  {
    title: 'Support',
    links: [
      { label: 'Help center', to: '#' },
      { label: 'Community', to: '#' },
      { label: 'Status', to: '#' },
    ],
  },
]

function Footer() {
  return (
    <footer style={{ background: '#FFFFFF', borderTop: '1px solid #DADCE0' }}>
      <div className="max-w-5xl mx-auto px-6 py-12">

        {/* Top row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 pb-10" style={{ borderBottom: '1px solid #DADCE0' }}>

          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <Link to="/" className="flex items-center gap-3 no-underline mb-4">
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold select-none"
                style={{ background: 'linear-gradient(135deg, #4285F4 0%, #1A73E8 100%)' }}
              >
                M
              </div>
              <span className="text-base font-medium" style={{ color: '#202124', fontFamily: "'Google Sans', 'Roboto', sans-serif" }}>
                MyApp
              </span>
            </Link>
            <p className="text-sm leading-relaxed" style={{ color: '#5F6368' }}>
              A clean, minimal starter built with React and Material Design principles.
            </p>
          </div>

          {/* Link sections */}
          {sections.map((section) => (
            <div key={section.title}>
              <p className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: '#202124', letterSpacing: '0.08em' }}>
                {section.title}
              </p>
              <ul className="space-y-3">
                {section.links.map(({ label, to }) => (
                  <li key={label}>
                    <Link
                      to={to}
                      className="text-sm no-underline transition-colors duration-150 hover:text-[#1A73E8]"
                      style={{ color: '#5F6368' }}
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom row */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-sm" style={{ color: '#80868B' }}>
            © {new Date().getFullYear()} MyApp Inc. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            {['Privacy', 'Terms'].map((item) => (
              <Link
                key={item}
                to="#"
                className="text-sm no-underline transition-colors duration-150 hover:text-[#1A73E8]"
                style={{ color: '#80868B' }}
              >
                {item}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
