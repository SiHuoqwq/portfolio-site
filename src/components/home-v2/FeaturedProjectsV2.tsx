import { featuredProjects } from '../../data/homeV2'
import HomeSection from './HomeSection'
import ProjectShowcase from './ProjectShowcase'

export default function FeaturedProjectsV2() {
  return (
    <HomeSection
      id="projects"
      eyebrow="Featured Projects"
      title="两个真正做出来的 AI 应用"
      intro="这里优先展示真实产品截图和工程决策，而不是把项目压缩成普通卡片。"
      className="pt-12"
    >
      <div className="divide-y divide-slate-200">
        {featuredProjects.map((project) => (
          <ProjectShowcase key={project.slug} project={project} />
        ))}
      </div>
    </HomeSection>
  )
}
