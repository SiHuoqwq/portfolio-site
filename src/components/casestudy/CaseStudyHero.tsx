import { Link } from 'react-router-dom'
import TechTag from '../shared/TechTag'

interface Props {
  name: string
  subtitle: string
  techTags: { label: string; variant?: 'default' | 'agent' | 'rag' | 'fullstack' }[]
}

export default function CaseStudyHero({ name, subtitle, techTags }: Props) {
  return (
    <section className="pt-24 pb-12">
      <Link
        to="/#projects"
        className="inline-flex items-center gap-2 text-text-secondary hover:text-text-primary transition-colors text-sm mb-6"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M19 12H5M12 19l-7-7 7-7" />
        </svg>
        返回项目列表
      </Link>
      <h1 className="text-[32px] font-semibold text-text-primary mb-3">{name}</h1>
      <p className="text-text-secondary text-[15px] mb-6 max-w-[640px]">{subtitle}</p>
      <div className="flex flex-wrap gap-2">
        {techTags.map((t) => (
          <TechTag key={t.label} label={t.label} variant={t.variant} />
        ))}
      </div>
    </section>
  )
}
