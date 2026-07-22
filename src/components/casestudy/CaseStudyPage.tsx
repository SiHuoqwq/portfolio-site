import { useParams, Link } from 'react-router-dom'
import { caseStudies } from '../../data/projects'
import CaseStudyHero from './CaseStudyHero'
import CaseStudySection from './CaseStudySection'

export default function CaseStudyPage() {
  const { slug } = useParams<{ slug: string }>()
  const data = caseStudies.find((cs) => cs.slug === slug)

  if (!data) {
    return (
      <div style={{ background: '#FFFFFF', minHeight: '100vh' }} className="flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-[24px] font-semibold text-gray-900 mb-3">项目未找到</h1>
          <p className="text-text-secondary text-sm mb-6">找不到 slug 为 "{slug}" 的项目</p>
          <Link
            to="/#projects"
            className="inline-flex items-center gap-2 text-accent hover:text-accent-subtle transition-colors text-sm"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
            返回项目列表
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div style={{ background: '#FFFFFF', minHeight: '100vh' }}>
      <div className="max-w-7xl mx-auto px-8 pb-[120px]">
        <CaseStudyHero
          name={data.name}
          subtitle={data.subtitle}
          techTags={data.techTags}
        />

        <div className="mt-4 space-y-[80px]">
          {data.sections.map((section) => (
            <CaseStudySection key={section.id} section={section} />
          ))}
        </div>

        {data.githubUrl && (
          <div className="mt-[80px] pt-8 border-t border-gray-200 text-center">
            <a
              href={data.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-text-secondary hover:text-text-primary transition-colors text-sm"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
              </svg>
              GitHub 仓库
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="ml-0.5">
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3" />
              </svg>
            </a>
          </div>
        )}
      </div>
    </div>
  )
}
