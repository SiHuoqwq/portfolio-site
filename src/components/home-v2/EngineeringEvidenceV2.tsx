import { engineeringEvidence } from '../../data/homeV2'
import EvidenceRow from './EvidenceRow'
import HomeSection from './HomeSection'

export default function EngineeringEvidenceV2() {
  return (
    <HomeSection
      id="engineering"
      eyebrow="Engineering Evidence"
      title="工程能力不是口号"
      intro="这些是两个项目中实际落地过的工程选择，用来证明我能把 AI 功能做成可维护的应用。"
    >
      <div className="rounded-[8px] border-b border-slate-200">
        {engineeringEvidence.map((item) => (
          <EvidenceRow key={item.title} title={item.title} detail={item.detail} />
        ))}
      </div>
    </HomeSection>
  )
}
