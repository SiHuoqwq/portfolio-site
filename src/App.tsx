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
    <div style={{ background: '#FFFFFF' }}>
      <Navbar />
      <main>
        <FadeInSection>
          <HeroSection />
        </FadeInSection>
        <div className="space-y-[64px] pb-[96px]">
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
