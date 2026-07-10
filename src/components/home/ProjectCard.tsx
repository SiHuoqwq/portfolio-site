import { Link } from 'react-router-dom'
import type { ProjectCardData } from '../../types'
import ArchitectureDiagram from '../shared/ArchitectureDiagram'
import TechTag from '../shared/TechTag'

interface Props {
  project: ProjectCardData
}

export default function ProjectCard({ project }: Props) {
  return (
    <div className="rounded-xl bg-bg-surface border border-bg-border overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-accent/30">
      {/* Architecture thumbnail */}
      <div className="p-3">
        <ArchitectureDiagram type={project.architectureType} size="xs" />
      </div>

      <div className="px-6 pb-6">
        <h3 className="text-xl font-bold text-text-primary">{project.name}</h3>
        <p className="mt-2 text-[14px] leading-relaxed text-text-secondary">
          {project.tagline}
        </p>

        {/* Highlights */}
        <ul className="mt-4 space-y-1">
          {project.highlights.map((h, i) => (
            <li key={i} className="text-[13px] text-text-muted flex items-start gap-2">
              <span className="text-accent mt-1 flex-shrink-0">•</span>
              {h}
            </li>
          ))}
        </ul>

        {/* Tech tags */}
        <div className="mt-4 flex flex-wrap gap-2">
          {project.techTags.map((t) => (
            <TechTag key={t.label} label={t.label} variant={t.variant} />
          ))}
        </div>

        {/* Link */}
        <Link
          to={`/projects/${project.slug}`}
          className="inline-block mt-4 text-[13px] font-medium text-accent hover:text-text-primary transition-colors"
        >
          查看技术细节 →
        </Link>
      </div>
    </div>
  )
}
