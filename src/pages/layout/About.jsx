const stats = [
  { value: '10k+', label: 'Active users' },
  { value: '99.9%', label: 'Uptime' },
  { value: '50+', label: 'Countries' },
  { value: '4.9', label: 'Avg. rating' },
]

const team = [
  { name: 'Alex Rivera', role: 'Co-founder & CEO', initials: 'AR', color: '#1A73E8' },
  { name: 'Sam Chen', role: 'Head of Design', initials: 'SC', color: '#34A853' },
  { name: 'Jordan Kim', role: 'Lead Engineer', initials: 'JK', color: '#FBBC04' },
]

function About() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-20">

      {/* Header */}
      <div className="max-w-2xl mb-20">
        <p className="text-sm font-medium mb-3" style={{ color: '#1A73E8' }}>About us</p>
        <h1 className="text-4xl font-normal leading-tight mb-5" style={{ color: '#202124', fontFamily: "'Google Sans', 'Roboto', sans-serif" }}>
          We build tools that make developers more productive
        </h1>
        <p className="text-base leading-relaxed" style={{ color: '#5F6368' }}>
          MyApp started as a weekend project in 2023. Today it's used by thousands of teams to ship better software faster. We believe great tools should be simple, fast, and beautiful.
        </p>
      </div>

      {/* Stats */}
      <div
        className="grid grid-cols-2 md:grid-cols-4 gap-px mb-20 rounded-2xl overflow-hidden"
        style={{ background: '#DADCE0', border: '1px solid #DADCE0' }}
      >
        {stats.map(({ value, label }) => (
          <div key={label} className="flex flex-col items-center justify-center py-10 bg-white">
            <span className="text-3xl font-medium mb-1" style={{ color: '#1A73E8', fontFamily: "'Google Sans', 'Roboto', sans-serif" }}>{value}</span>
            <span className="text-sm" style={{ color: '#5F6368' }}>{label}</span>
          </div>
        ))}
      </div>

      {/* Divider */}
      <div style={{ borderTop: '1px solid #DADCE0' }} className="mb-20" />

      {/* Mission */}
      <div className="grid md:grid-cols-2 gap-16 mb-20 items-center">
        <div>
          <h2 className="text-2xl font-normal mb-4" style={{ color: '#202124', fontFamily: "'Google Sans', 'Roboto', sans-serif" }}>Our mission</h2>
          <p className="text-base leading-relaxed mb-4" style={{ color: '#5F6368' }}>
            We set out to remove the friction between an idea and its execution. Every feature we ship, every design choice we make, is guided by one question: <em>does this make our users' work easier?</em>
          </p>
          <p className="text-base leading-relaxed" style={{ color: '#5F6368' }}>
            We're a small, focused team that believes software should be invisible — it should just work.
          </p>
        </div>
        <div
          className="rounded-3xl h-64 flex items-center justify-center"
          style={{ background: 'linear-gradient(135deg, #E8F0FE 0%, #F3E8FD 100%)', border: '1px solid #C5D9FB' }}
        >
          <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#1A73E8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10" />
            <path d="M12 8v4l3 3" />
          </svg>
        </div>
      </div>

      {/* Team */}
      <div>
        <h2 className="text-2xl font-normal mb-8" style={{ color: '#202124', fontFamily: "'Google Sans', 'Roboto', sans-serif" }}>Meet the team</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {team.map(({ name, role, initials, color }) => (
            <div
              key={name}
              className="flex flex-col items-center text-center p-8 rounded-2xl bg-white transition-shadow duration-200 hover:shadow-md"
              style={{ border: '1px solid #DADCE0' }}
            >
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center text-white text-lg font-medium mb-4 select-none"
                style={{ background: color }}
              >
                {initials}
              </div>
              <p className="font-medium text-sm mb-1" style={{ color: '#202124' }}>{name}</p>
              <p className="text-sm" style={{ color: '#5F6368' }}>{role}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default About
