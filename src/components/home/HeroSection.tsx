import CTAButton from '../shared/CTAButton'
import { Link } from 'react-router-dom'

export default function HeroSection() {
  return (
    <section className="min-h-[75vh] flex items-center justify-center relative overflow-hidden">
      <div className="text-center max-w-[720px] mx-auto px-6">
        <h1 className="text-[36px] md:text-[52px] leading-[1.1] font-bold tracking-tight text-text-primary">
          刘燚
        </h1>
        <p className="mt-3 text-[20px] md:text-[24px] font-semibold text-accent">
          AI 应用开发工程师
        </p>

        <p className="mt-6 text-[17px] leading-relaxed text-text-secondary max-w-[560px] mx-auto">
          信科本科，数学建模背景
          <br />
          独立完成 Agent、RAG 与全栈 AI 系统从方案设计到工程实现
        </p>

        <div className="mt-9 flex flex-wrap justify-center gap-x-5 gap-y-2 text-[13px] font-mono font-medium tracking-wide text-accent">
          <span>LLM 应用</span>
          <span className="text-text-muted">·</span>
          <span>Agent 系统</span>
          <span className="text-text-muted">·</span>
          <span>RAG</span>
          <span className="text-text-muted">·</span>
          <span>全栈工程</span>
        </div>

        <div className="mt-12">
          <Link to="/#projects">
            <CTAButton variant="secondary">查看项目 ↓</CTAButton>
          </Link>
        </div>
      </div>
    </section>
  )
}
