import { useState } from 'react'

function InputField({ label, id, type = 'text', placeholder, value, onChange, required }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-medium" style={{ color: '#202124' }}>
        {label} {required && <span style={{ color: '#1A73E8' }}>*</span>}
      </label>
      <input
        id={id}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        required={required}
        className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all duration-150"
        style={{
          border: '1px solid #DADCE0',
          background: '#FFFFFF',
          color: '#202124',
          fontFamily: "'Google Sans', 'Roboto', sans-serif",
        }}
        onFocus={(e) => { e.target.style.borderColor = '#1A73E8'; e.target.style.boxShadow = '0 0 0 3px #E8F0FE' }}
        onBlur={(e) => { e.target.style.borderColor = '#DADCE0'; e.target.style.boxShadow = 'none' }}
      />
    </div>
  )
}

function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [sent, setSent] = useState(false)

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }))

  function handleSubmit(e) {
    e.preventDefault()
    setSent(true)
  }

  return (
    <div className="max-w-5xl mx-auto px-6 py-20">
      <div className="grid md:grid-cols-2 gap-16 items-start">

        {/* Left: info */}
        <div>
          <p className="text-sm font-medium mb-3" style={{ color: '#1A73E8' }}>Contact us</p>
          <h1 className="text-4xl font-normal leading-tight mb-5" style={{ color: '#202124', fontFamily: "'Google Sans', 'Roboto', sans-serif" }}>
            We'd love to hear from you
          </h1>
          <p className="text-base leading-relaxed mb-10" style={{ color: '#5F6368' }}>
            Whether you have a question, feedback, or just want to say hello — our team is here and usually responds within one business day.
          </p>

          <div className="flex flex-col gap-6">
            {[
              {
                icon: (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                ),
                label: 'Email',
                value: 'hello@myapp.io',
              },
              {
                icon: (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                ),
                label: 'Location',
                value: 'San Francisco, CA',
              },
            ].map(({ icon, label, value }) => (
              <div key={label} className="flex items-center gap-4">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: '#E8F0FE', color: '#1A73E8' }}
                >
                  {icon}
                </div>
                <div>
                  <p className="text-xs font-medium mb-0.5" style={{ color: '#5F6368' }}>{label}</p>
                  <p className="text-sm font-medium" style={{ color: '#202124' }}>{value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: form */}
        <div className="bg-white rounded-3xl p-8" style={{ border: '1px solid #DADCE0' }}>
          {sent ? (
            <div className="flex flex-col items-center text-center py-10 gap-4">
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center"
                style={{ background: '#E6F4EA', color: '#34A853' }}
              >
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </div>
              <h3 className="text-xl font-medium" style={{ color: '#202124' }}>Message sent!</h3>
              <p className="text-sm leading-relaxed" style={{ color: '#5F6368' }}>
                Thanks for reaching out. We'll get back to you within one business day.
              </p>
              <button
                onClick={() => { setSent(false); setForm({ name: '', email: '', subject: '', message: '' }) }}
                className="mt-4 px-6 py-2.5 rounded-full text-sm font-medium transition-colors duration-150"
                style={{ color: '#1A73E8', border: '1px solid #DADCE0' }}
              >
                Send another
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <h2 className="text-lg font-medium mb-1" style={{ color: '#202124' }}>Send a message</h2>

              <div className="grid grid-cols-2 gap-4">
                <InputField label="Name" id="name" placeholder="Your name" value={form.name} onChange={set('name')} required />
                <InputField label="Email" id="email" type="email" placeholder="you@example.com" value={form.email} onChange={set('email')} required />
              </div>
              <InputField label="Subject" id="subject" placeholder="How can we help?" value={form.subject} onChange={set('subject')} />

              <div className="flex flex-col gap-1.5">
                <label htmlFor="message" className="text-sm font-medium" style={{ color: '#202124' }}>
                  Message <span style={{ color: '#1A73E8' }}>*</span>
                </label>
                <textarea
                  id="message"
                  rows={5}
                  placeholder="Tell us more…"
                  value={form.message}
                  onChange={set('message')}
                  required
                  className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all duration-150 resize-none"
                  style={{
                    border: '1px solid #DADCE0',
                    background: '#FFFFFF',
                    color: '#202124',
                    fontFamily: "'Google Sans', 'Roboto', sans-serif",
                  }}
                  onFocus={(e) => { e.target.style.borderColor = '#1A73E8'; e.target.style.boxShadow = '0 0 0 3px #E8F0FE' }}
                  onBlur={(e) => { e.target.style.borderColor = '#DADCE0'; e.target.style.boxShadow = 'none' }}
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-full text-sm font-medium text-white transition-all duration-150 hover:shadow-md active:scale-[0.98]"
                style={{ background: '#1A73E8' }}
              >
                Send message
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}

export default Contact
