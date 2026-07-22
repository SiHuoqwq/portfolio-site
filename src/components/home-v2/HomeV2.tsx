import NavbarV2 from './NavbarV2'
import HeroV2 from './HeroV2'
import FeaturedProjectsV2 from './FeaturedProjectsV2'
import CapabilityV2 from './CapabilityV2'
import EngineeringEvidenceV2 from './EngineeringEvidenceV2'
import AboutV2 from './AboutV2'

export default function HomeV2() {
  return (
    <div className="min-h-screen bg-white text-slate-950">
      <NavbarV2 />
      <main>
        <HeroV2 />
        <FeaturedProjectsV2 />
        <CapabilityV2 />
        <EngineeringEvidenceV2 />
        <AboutV2 />
      </main>
      <footer className="border-t border-slate-200 py-8 text-center text-[13px] text-slate-500">
        刘燚 · AI Application Developer Portfolio · 3534543791@qq.com
      </footer>
    </div>
  )
}
