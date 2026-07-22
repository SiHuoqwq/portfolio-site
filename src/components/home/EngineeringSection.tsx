import SectionHeading from '../shared/SectionHeading'
import SectionSubtitle from '../shared/SectionSubtitle'
import EngineeringCard from './EngineeringCard'
import { engineeringModules } from '../../data/engineering'

export default function EngineeringSection() {
  return (
    <section id="engineering" className="w-full">
      <div className="max-w-[1120px] mx-auto px-6 py-16">
        <div className="max-w-[900px] mx-auto">
          <SectionHeading title="技术实践" />
          <SectionSubtitle>
            在项目中遇到的技术选择，以及选择背后的思考。
          </SectionSubtitle>

          <div className="mt-8 space-y-6">
            {engineeringModules.map((mod) => (
              <EngineeringCard key={mod.id} module={mod} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
