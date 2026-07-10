import CTAButton from '../shared/CTAButton'
import { Link } from 'react-router-dom'

export default function HeroSection() {
  return (
    <section className="min-h-[90vh] flex items-center justify-center relative overflow-hidden">
      {/* Subtle top-right glow */}
      <div
        className="fixed top-0 right-0 w-[600px] h-[600px] pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(29,78,216,0.08) 0%, transparent 70%)',
          filter: 'blur(100px)',
        }}
      />

      <div className="text-center max-w-[720px] px-6">
        <h1 className="text-[36px] md:text-[52px] leading-[1.1] font-bold tracking-tight text-text-primary">
          AI Application Developer
        </h1>

        <p className="mt-6 text-[17px] leading-relaxed text-text-secondary max-w-[560px] mx-auto">
          数学建模背景，AI 应用方向
          <br />
          独立完成 Agent、RAG 与全栈 AI 系统从方案设计到工程实现
        </p>

        <div className="mt-9 flex flex-wrap justify-center gap-x-5 gap-y-2 text-[13px] font-mono font-medium tracking-wide text-accent">
          <span>LLM Applications</span>
          <span className="text-text-muted">·</span>
          <span>Agent Systems</span>
          <span className="text-text-muted">·</span>
          <span>RAG</span>
          <span className="text-text-muted">·</span>
          <span>Full-stack Engineering</span>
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
