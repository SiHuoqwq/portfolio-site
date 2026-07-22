import { Link } from 'react-router-dom'
import ProductScreenshot from './ProductScreenshot'
import ProjectProofList from './ProjectProofList'

interface Project {
  title: string
  subtitle: string
  positioning: string
  screenshot: string
  screenshotAlt: string
  productIntro: string
  capabilities: string[]
  decisions: string[]
  githubUrl: string
  caseStudyUrl: string
}

interface Props {
  project: Project
}

export default function ProjectShowcase({ project }: Props) {
  return (
    <article className="py-12 first:pt-0 last:pb-0">
      <div className="mb-8 max-w-[780px]">
        <div className="text-[14px] font-semibold text-blue-700">{project.subtitle}</div>
        <h3 className="mt-2 text-[38px] font-semibold tracking-tight text-slate-950 md:text-[52px]">
          {project.title}
        </h3>
        <p className="mt-4 text-[18px] leading-8 text-slate-600">{project.positioning}</p>
      </div>

      <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1.45fr)_minmax(340px,0.9fr)] xl:gap-10">
        <ProductScreenshot image={project.screenshot} alt={project.screenshotAlt} title={project.title} />

        <div className="rounded-[8px] border border-slate-200 bg-white p-6 shadow-sm">
          <div className="text-[13px] font-semibold text-slate-500">产品介绍</div>
          <p className="mt-3 text-[15px] leading-7 text-slate-700">{project.productIntro}</p>

          <div className="mt-7 space-y-7">
            <ProjectProofList title="核心能力" items={project.capabilities} />
            <ProjectProofList title="技术决策" items={project.decisions} />
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-[8px] border border-slate-300 px-4 py-2.5 text-[14px] font-semibold text-slate-700 transition hover:border-slate-400 hover:bg-slate-50"
            >
              GitHub
            </a>
            <Link
              to={project.caseStudyUrl}
              className="inline-flex items-center justify-center rounded-[8px] bg-slate-950 px-4 py-2.5 text-[14px] font-semibold text-white transition hover:bg-blue-700"
            >
              查看 Case Study
            </Link>
          </div>
        </div>
      </div>
    </article>
  )
}
