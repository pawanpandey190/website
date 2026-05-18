import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import { ThemeProvider } from './context/ThemeContext'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import DemoModal from './components/DemoModal'
import HomePage from './pages/HomePage'
import AboutPage from './pages/AboutPage'
import BlogPage from './pages/BlogPage'
import CareersPage from './pages/CareersPage'
import ContactPage from './pages/ContactPage'
import PrivacyPage from './pages/PrivacyPage'
import TermsPage from './pages/TermsPage'
import SecurityPage from './pages/SecurityPage'
import CompliancePage from './pages/CompliancePage'
import DocsPage from './pages/DocsPage'
import PlatformPage from './pages/PlatformPage'
import GapIntelligencePage from './pages/GapIntelligencePage'
import InnovationPage from './pages/InnovationPage'
import PricingPage from './pages/PricingPage'
import PartnersPage from './pages/PartnersPage'
import SolutionDetailPage from './pages/SolutionDetailPage'
import IntegrationsPage from './pages/IntegrationsPage'
import PillarsPage from './pages/PillarsPage'
import { DemoModalProvider } from './context/DemoModalContext'

// Enhanced navigation observer: handles scroll-to-top AND hash-based scrolling across pages
function NavigationObserver() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    // If there's a hash (e.g., #platform), try to find the element and scroll to it
    if (hash) {
      const id = hash.replace('#', '')
      const element = document.getElementById(id)

      if (element) {
        // Delay slightly to ensure the page has rendered
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' })
        }, 100)
        return
      }
    }

    // Default fallback: scroll to top on path change
    window.scrollTo(0, 0)
  }, [pathname, hash])

  return null
}

function Layout() {
  return (
    <div className="min-h-screen bg-white">
      <NavigationObserver />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/careers" element={<CareersPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="/security" element={<SecurityPage />} />
          <Route path="/compliance" element={<CompliancePage />} />
          <Route path="/platform" element={<PlatformPage />} />
          <Route path="/gap-intelligence" element={<GapIntelligencePage />} />
          <Route path="/innovation" element={<InnovationPage />} />
          <Route path="/pricing" element={<PricingPage />} />
          <Route path="/partners" element={<PartnersPage />} />
          <Route path="/integrations" element={<IntegrationsPage />} />
          <Route path="/pillars" element={<PillarsPage />} />
          <Route path="/solutions/:slug" element={<SolutionDetailPage />} />
          <Route path="/docs/:topic" element={<DocsPage />} />
          <Route path="/docs" element={<DocsPage />} />
        </Routes>
      </main>
      <Footer />
      <DemoModal />
    </div>
  )
}

export default function App() {
  return (
    <ThemeProvider>
      <DemoModalProvider>
        <BrowserRouter>
          <Layout />
        </BrowserRouter>
      </DemoModalProvider>
    </ThemeProvider>
  )
}
