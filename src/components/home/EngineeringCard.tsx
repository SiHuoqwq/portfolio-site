import type { EngineeringModule } from '../../types'
import ArchitectureDiagram from '../shared/ArchitectureDiagram'

interface Props {
  module: EngineeringModule
}

export default function EngineeringCard({ module }: Props) {
  return (
    <div className="rounded-xl bg-bg-surface border border-bg-border p-6">
      <h3 className="text-base font-semibold text-text-primary">{module.title}</h3>

      <div className="mt-5">
        <ArchitectureDiagram type={module.architectureType} size="md" />
      </div>

      <p className="mt-5 text-[14px] leading-relaxed text-text-muted">
        {module.description}
      </p>
    </div>
  )
}
