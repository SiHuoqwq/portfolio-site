import SectionHeading from '../shared/SectionHeading'
import TechStackGrid from './TechStackGrid'

export default function AboutSection() {
  return (
    <section id="about" className="w-full">
      <div className="max-w-[1120px] mx-auto px-6 py-16">
        <div className="max-w-[640px] mx-auto">
          <SectionHeading title="关于我" />

          <div className="mt-8 text-[15px] leading-relaxed text-text-muted">
            <p>
              信息与计算科学专业本科生。从数学建模和计算机基础出发，正在转向 AI 应用开发方向。专注于 LLM 应用、Agent 系统和 RAG 等方向，能独立完成 AI 应用从方案设计到前后端实现的完整流程。
            </p>
          </div>

          <div className="mt-10">
            <TechStackGrid />
          </div>
        </div>
      </div>
    </section>
  )
}
