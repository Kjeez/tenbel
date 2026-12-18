import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router'
import Home from './pages/Home'
import MWCShowcase from './pages/MWCShowcase'
import MWCShowcaseV2 from './pages/MWCShowcaseV2'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/mwc" element={<MWCShowcase />} />
        <Route path="/mwc-v2" element={<MWCShowcaseV2 />} />
      </Routes>
    </>
  )
}
