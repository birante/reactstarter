import Navbar from './layout/Navbar'
import Footer from './layout/Footer'

function Layout({ children }) {
  return (
      <div className="flex flex-col min-h-screen" style={{ background: '#F8F9FA' }}>
        <Navbar />
        <main className="grow">
          {children}
        </main>
        <Footer />
      </div>
  )
}

export default Layout