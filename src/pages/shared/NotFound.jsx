import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] px-6 text-center">
      <p
        className="text-8xl font-normal mb-4 select-none"
        style={{ color: '#DADCE0', fontFamily: "'Google Sans', 'Roboto', sans-serif", lineHeight: 1 }}
      >
        404
      </p>
      <h1 className="text-2xl font-normal mb-3" style={{ color: '#202124', fontFamily: "'Google Sans', 'Roboto', sans-serif" }}>
        Page not found
      </h1>
      <p className="text-base mb-8 max-w-sm" style={{ color: '#5F6368' }}>
        The page you're looking for doesn't exist or may have been moved.
      </p>
      <Link
        to="/"
        className="px-7 py-3 rounded-full text-sm font-medium text-white no-underline transition-all duration-150 hover:shadow-lg active:scale-95"
        style={{ background: '#1A73E8' }}
      >
        Back to home
      </Link>
    </div>
  )
}

export default NotFound
