import type { CaseStudySection as CaseStudySectionData } from '../../types'
import ArchitectureDiagram from '../shared/ArchitectureDiagram'
import DecisionCard from './DecisionCard'
import DemoFlow from './DemoFlow'

interface Props {
  section: CaseStudySectionData
}

function renderText(content: string) {
  return content.split('\n\n').map((paragraph, i) => {
    const html = paragraph.replace(/\*\*(.*?)\*\*/g, '<strong class="text-gray-900 font-semibold">$1</strong>')
    return (
      <p
        key={i}
        className="text-text-secondary text-[16px] leading-relaxed"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    )
  })
}

export default function CaseStudySection({ section }: Props) {
  return (
    <section>
      <div className="flex items-baseline gap-3 mb-6">
        <span className="text-[13px] font-mono text-accent">{section.id}</span>
        <h2 className="text-[22px] font-semibold text-gray-900">{section.title}</h2>
      </div>

      {section.type === 'text' && section.content && (
        <div className="flex flex-col gap-4 max-w-[720px] mx-auto">
          {renderText(section.content)}
        </div>
      )}

      {section.type === 'architecture' && section.architectureType && (
        <div className="flex justify-center">
          <div className="w-full max-w-[720px]">
            <ArchitectureDiagram type={section.architectureType} size="lg" />
          </div>
        </div>
      )}

      {section.type === 'decisions' && section.decisions && (
        <div className="max-w-[720px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-4">
          {section.decisions.map((d, i) => (
            <DecisionCard key={i} question={d.question} answer={d.answer} />
          ))}
        </div>
      )}

      {section.type === 'demo' && section.demoSteps && (
        <div className="max-w-[800px] mx-auto">
          <DemoFlow steps={section.demoSteps} />
        </div>
      )}
    </section>
  )
}
