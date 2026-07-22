import SectionHeading from '../shared/SectionHeading'
import ProjectCard from './ProjectCard'
import { projectCards } from '../../data/projects'

export default function ProjectsSection() {
  return (
    <section id="projects" className="w-full">
      <div className="max-w-[1120px] mx-auto px-6 py-16">
        <div className="max-w-[1000px] mx-auto">
          <SectionHeading title="项目实践" />

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-6">
            {projectCards.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
