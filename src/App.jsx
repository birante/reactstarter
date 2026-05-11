import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'

import Home from './pages/layout/Home'
import About from './pages/layout/About'
import Contact from './pages/layout/Contact'
import NotFound from './pages/shared/NotFound'

function App() {
  return (
    <div>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Layout>
    </div>
  )
}

export default App
