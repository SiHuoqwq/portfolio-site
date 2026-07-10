import type { CaseStudySection as CaseStudySectionData } from '../../types'
import ArchitectureDiagram from '../shared/ArchitectureDiagram'
import DecisionCard from './DecisionCard'
import DemoFlow from './DemoFlow'

interface Props {
  section: CaseStudySectionData
}

function renderText(content: string) {
  return content.split('\n\n').map((paragraph, i) => {
    const html = paragraph.replace(/\*\*(.*?)\*\*/g, '<strong class="text-text-primary font-semibold">$1</strong>')
    return (
      <p
        key={i}
        className="text-text-secondary text-[14px] leading-relaxed"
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
        <h2 className="text-[20px] font-semibold text-text-primary">{section.title}</h2>
      </div>

      <div className="pl-[calc(2rem+12px)]">
        {section.type === 'text' && section.content && (
          <div className="flex flex-col gap-4 max-w-[680px]">
            {renderText(section.content)}
          </div>
        )}

        {section.type === 'architecture' && section.architectureType && (
          <ArchitectureDiagram type={section.architectureType} size="lg" />
        )}

        {section.type === 'decisions' && section.decisions && (
          <div className="flex flex-col gap-6 max-w-[680px]">
            {section.decisions.map((d, i) => (
              <DecisionCard key={i} question={d.question} answer={d.answer} />
            ))}
          </div>
        )}

        {section.type === 'demo' && section.demoSteps && (
          <div className="max-w-[720px]">
            <DemoFlow steps={section.demoSteps} />
          </div>
        )}
      </div>
    </section>
  )
}
