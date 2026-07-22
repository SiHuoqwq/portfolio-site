import { capabilities } from '../../data/homeV2'
import CapabilityItem from './CapabilityItem'
import HomeSection from './HomeSection'

export default function CapabilityV2() {
  return (
    <HomeSection
      id="capability"
      eyebrow="Capability"
      title="我能解决什么问题"
      intro="能力不以技能标签呈现，而是以 AI 应用开发中真实需要解决的问题呈现。"
    >
      <div className="grid gap-4 md:grid-cols-2">
        {capabilities.map((item) => (
          <CapabilityItem key={item.title} title={item.title} description={item.description} proof={item.proof} />
        ))}
      </div>
    </HomeSection>
  )
}
