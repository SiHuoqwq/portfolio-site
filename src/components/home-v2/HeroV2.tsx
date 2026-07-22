import { heroMetrics } from '../../data/homeV2'
import HomeContainer from './HomeContainer'
import HeroMetric from './HeroMetric'

export default function HeroV2() {
  return (
    <section className="flex min-h-[88vh] items-center pt-20">
      <HomeContainer>
        <div className="mx-auto max-w-[900px] text-center xl:translate-x-8 2xl:translate-x-12">
          <div className="text-[15px] font-semibold text-slate-950">刘燚</div>
          <h1 className="mt-5 text-[48px] font-semibold leading-[1.05] tracking-tight text-slate-950 md:text-[72px]">
            AI 应用开发工程师
          </h1>
          <p className="mx-auto mt-6 max-w-[720px] text-[22px] leading-9 text-slate-600">
            独立完成 AI Agent、RAG 和全栈应用开发。
          </p>

          <div className="mx-auto mt-9 grid max-w-[860px] grid-cols-2 gap-3 md:grid-cols-4">
            {heroMetrics.map((metric) => (
              <HeroMetric key={metric.label} value={metric.value} label={metric.label} />
            ))}
          </div>

          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center justify-center rounded-[8px] bg-blue-600 px-5 py-3 text-[14px] font-semibold text-white shadow-sm transition hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
            >
              查看项目
            </a>
            <a
              href="/resume.pdf"
              className="inline-flex items-center justify-center rounded-[8px] border border-slate-300 px-5 py-3 text-[14px] font-semibold text-slate-700 transition hover:border-slate-400 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 focus-visible:ring-offset-2"
            >
              下载简历
            </a>
          </div>
        </div>
      </HomeContainer>
    </section>
  )
}
