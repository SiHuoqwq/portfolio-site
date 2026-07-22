import SectionHeading from '../shared/SectionHeading'
import TechStackGrid from './TechStackGrid'

export default function AboutSection() {
  return (
    <section id="about">
      <div className="text-center">
        <SectionHeading title="关于我" />
      </div>

      <div className="mt-6 max-w-3xl mx-auto text-center text-[15px] leading-relaxed text-text-secondary">
        <p>
          信息与计算科学专业本科生。从数学建模和计算机基础出发，专注于大模型应用开发方向。能独立完成 AI 应用从方案设计到前后端实现的完整流程，对 Agent、RAG 和全栈系统工程有系统的实践和理解。
        </p>
      </div>

      <div className="mt-10 flex justify-center">
        <TechStackGrid />
      </div>
    </section>
  )
}
