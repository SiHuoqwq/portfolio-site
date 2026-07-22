import { Link } from 'react-router-dom'
import type { HomeProject } from '../../data/homeProjects'
import BrowserMockup from './BrowserMockup'

interface Props {
  project: HomeProject
}

const accentStyles = {
  blue: {
    eyebrow: 'text-blue-700',
    chip: 'bg-blue-50 text-blue-700 border-blue-100',
    button: 'bg-blue-600 hover:bg-blue-700 focus-visible:ring-blue-500',
    marker: 'bg-blue-600',
  },
  purple: {
    eyebrow: 'text-violet-700',
    chip: 'bg-violet-50 text-violet-700 border-violet-100',
    button: 'bg-violet-600 hover:bg-violet-700 focus-visible:ring-violet-500',
    marker: 'bg-violet-600',
  },
}

export default function FeaturedProjectPanel({ project }: Props) {
  const accent = accentStyles[project.accent]

  return (
    <article className="grid gap-8 rounded-[8px] border border-slate-200 bg-white p-5 shadow-sm lg:grid-cols-[minmax(0,1.5fr)_minmax(340px,1fr)] lg:gap-9 lg:p-7 xl:p-8">
      <div className="flex items-center">
        <BrowserMockup image={project.screenshot} alt={project.screenshotAlt} title={project.name} />
      </div>

      <div className="flex flex-col justify-center">
        <div className={`text-[13px] font-semibold ${accent.eyebrow}`}>{project.productName}</div>
        <h3 className="mt-2 text-[30px] font-semibold tracking-tight text-slate-950">{project.name}</h3>
        <p className="mt-2 text-[15px] font-semibold text-slate-500">{project.roleName}</p>
        <p className="mt-4 text-[16px] leading-7 text-slate-600">{project.summary}</p>

        <div className="mt-5 grid gap-3">
          <div className="rounded-[8px] border border-slate-200 bg-slate-50 p-4">
            <div className="text-[12px] font-semibold uppercase tracking-[0.08em] text-slate-500">产品价值</div>
            <p className="mt-2 text-[14px] leading-6 text-slate-700">{project.value}</p>
          </div>
          <div className="rounded-[8px] border border-slate-200 bg-white p-4">
            <div className="text-[12px] font-semibold uppercase tracking-[0.08em] text-slate-500">工程成果</div>
            <p className="mt-2 text-[14px] leading-6 text-slate-700">{project.outcome}</p>
          </div>
        </div>

        <div className="mt-5">
          <div className="text-[13px] font-semibold text-slate-900">核心能力</div>
          <ul className="mt-3 space-y-2.5">
            {project.capabilities.map((capability) => (
              <li key={capability} className="flex gap-3 text-[14px] leading-6 text-slate-600">
                <span className={`mt-2 h-1.5 w-1.5 flex-none rounded-full ${accent.marker}`} />
                <span>{capability}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.techHighlights.map((item) => (
            <span key={item} className={`rounded-md border px-2.5 py-1 text-[12px] font-medium ${accent.chip}`}>
              {item}
            </span>
          ))}
        </div>

        <div className="mt-7 flex flex-wrap gap-3">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-[8px] border border-slate-300 px-4 py-2.5 text-[14px] font-semibold text-slate-700 transition hover:border-slate-400 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 focus-visible:ring-offset-2"
          >
            GitHub
          </a>
          <Link
            to={project.caseStudyUrl}
            className={`inline-flex items-center justify-center rounded-[8px] px-4 py-2.5 text-[14px] font-semibold text-white transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${accent.button}`}
          >
            查看 Case Study
          </Link>
        </div>
      </div>
    </article>
  )
}
