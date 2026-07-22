import FeaturedProjectPanel from './FeaturedProjectPanel'
import { homeProjects } from '../../data/homeProjects'

export default function ProjectsSection() {
  return (
    <section id="projects" className="mx-auto w-full max-w-[1280px] scroll-mt-24 px-6 md:px-12">
      <div id="cases" className="mb-10 max-w-3xl scroll-mt-24">
        <div className="text-[13px] font-semibold text-blue-700">Product proof</div>
        <h2 className="mt-3 text-[34px] font-semibold tracking-tight text-slate-950 md:text-[42px]">
          用真实产品截图证明交付能力
        </h2>
        <p className="mt-4 text-[17px] leading-8 text-slate-600">
          首页不再把项目压缩成小卡片，而是把两个 AI 应用作为产品展示：先看运行界面，再看产品价值、核心能力和工程成果。
        </p>
      </div>

      <div className="space-y-10">
        {homeProjects.map((project) => (
          <FeaturedProjectPanel key={project.slug} project={project} />
        ))}
      </div>
    </section>
  )
}
