import { BrowserRouter, Routes, Route } from 'react-router-dom'
import HomeV2 from './components/home-v2/HomeV2'
import CaseStudyPage from './components/casestudy/CaseStudyPage'

function HomePage() {
  return <HomeV2 />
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
