import type { EngineeringModule } from '../../types'
import ArchitectureDiagram from '../shared/ArchitectureDiagram'

interface Props {
  module: EngineeringModule
}

export default function EngineeringCard({ module }: Props) {
  return (
    <div className="rounded-xl bg-white border border-gray-200 shadow-sm p-6 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md">
      <h3 className="text-base font-semibold text-gray-900">{module.title}</h3>

      <div className="mt-5">
        <ArchitectureDiagram type={module.architectureType} size="md" />
      </div>

      <p className="mt-5 text-[14px] leading-relaxed text-text-secondary">
        {module.description}
      </p>
    </div>
  )
}
