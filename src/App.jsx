import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Problem from './components/Problem'
import Solution from './components/Solution'
import PlatformOverview from './components/PlatformOverview'
import Capabilities from './components/Capabilities'
import UseCases from './components/UseCases'
import HowItWorks from './components/HowItWorks'
import DemoPreview from './components/DemoPreview'
import Testimonials from './components/Testimonials'
import Pricing from './components/Pricing'
import CTA from './components/CTA'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen bg-navy">
      <Navbar />
      <main>
        <Hero />
        <Problem />
        <Solution />
        <PlatformOverview />
        <Capabilities />
        <UseCases />
        <HowItWorks />
        <DemoPreview />
        <Testimonials />
        <Pricing />
        <CTA />
      </main>
      <Footer />
    </div>
  )
}
