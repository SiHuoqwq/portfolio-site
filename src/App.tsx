import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import HeroSection from './components/home/HeroSection'
import ProjectsSection from './components/home/ProjectsSection'
import EngineeringSection from './components/home/EngineeringSection'
import AboutSection from './components/home/AboutSection'
import ContactSection from './components/home/ContactSection'
import CaseStudyPage from './components/casestudy/CaseStudyPage'
import FadeInSection from './components/shared/FadeInSection'

function HomePage() {
  return (
    <div style={{ background: '#0a0e17' }}>
      <Navbar />
      <main className="max-w-[1120px] mx-auto px-6">
        <FadeInSection>
          <HeroSection />
        </FadeInSection>
        <div className="space-y-[120px] pb-[120px]">
          <FadeInSection><ProjectsSection /></FadeInSection>
          <FadeInSection><EngineeringSection /></FadeInSection>
          <FadeInSection><AboutSection /></FadeInSection>
          <FadeInSection><ContactSection /></FadeInSection>
        </div>
      </main>
      <Footer />
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/projects/:slug" element={<CaseStudyPage />} />
      </Routes>
    </BrowserRouter>
  )
}
