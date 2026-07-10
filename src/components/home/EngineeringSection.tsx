import SectionHeading from '../shared/SectionHeading'
import SectionSubtitle from '../shared/SectionSubtitle'
import EngineeringCard from './EngineeringCard'
import { engineeringModules } from '../../data/engineering'

export default function EngineeringSection() {
  return (
    <section id="engineering">
      <SectionHeading title="技术实践" />
      <SectionSubtitle>
        在项目中遇到的技术选择，以及选择背后的思考。
      </SectionSubtitle>

      <div className="mt-12 space-y-8">
        {engineeringModules.map((mod) => (
          <EngineeringCard key={mod.id} module={mod} />
        ))}
      </div>
    </section>
  )
}
