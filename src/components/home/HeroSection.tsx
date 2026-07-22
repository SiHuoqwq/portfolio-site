import BrowserMockup from './BrowserMockup'

const proofMetrics = [
  { value: '2', label: '完整 AI 应用' },
  { value: '14+', label: 'Agent 工具' },
  { value: 'RAG', label: '三层检索' },
  { value: 'SSE', label: '流式交互' },
]

export default function HeroSection() {
  return (
    <section className="mx-auto flex min-h-[92vh] w-full max-w-[1280px] items-center px-6 pt-24 md:px-12">
      <div className="grid w-full gap-10 lg:grid-cols-2 lg:items-center xl:gap-14">
        <div>
          <div className="inline-flex rounded-full border border-blue-100 bg-blue-50 px-3 py-1 text-[13px] font-semibold text-blue-700">
            2026届本科 · 信息与计算科学 · 杭州 / 上海 / 深圳求职
          </div>

          <h1 className="mt-6 text-[52px] font-semibold leading-[1.05] tracking-tight text-slate-950 md:text-[68px]">
            刘燚
          </h1>

          <p className="mt-5 text-[23px] font-semibold text-slate-900 md:text-[28px]">
            AI应用开发工程师 / 后端开发工程师
          </p>

          <p className="mt-5 max-w-[620px] text-[18px] leading-8 text-slate-600">
            我关注的不是“用了哪些技术”，而是把 Agent、RAG、后端 API、前端交互和数据处理组合成真正可运行的 AI 产品。
          </p>

          <div className="mt-6 rounded-[8px] border border-slate-200 bg-slate-50 p-4">
            <div className="text-[13px] font-semibold text-slate-500">核心证明</div>
            <p className="mt-2 text-[15px] leading-7 text-slate-700">
              独立完成两个完整 AI 应用：AI Data Analyst 和 RAG Notebook，覆盖产品界面、AI 编排、数据存储、流式交互和工程验证。
            </p>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="inline-flex items-center justify-center rounded-[8px] bg-blue-600 px-5 py-3 text-[14px] font-semibold text-white shadow-sm transition hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
            >
              查看项目证明
            </a>
            <a
              href="/resume.pdf"
              className="inline-flex items-center justify-center rounded-[8px] border border-slate-300 px-5 py-3 text-[14px] font-semibold text-slate-700 transition hover:border-slate-400 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 focus-visible:ring-offset-2"
            >
              下载简历
            </a>
          </div>
        </div>

        <div className="space-y-4">
          <BrowserMockup
            image="/screenshots/aidata-toolcalling.png"
            alt="AI Data Analyst Agent 工具调用过程截图"
            title="AI Data Analyst · Agent workflow"
          />

          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {proofMetrics.map((metric) => (
              <div key={metric.label} className="rounded-[8px] border border-slate-200 bg-white p-4 shadow-sm">
                <div className="text-[24px] font-semibold text-slate-950">{metric.value}</div>
                <div className="mt-1 text-[12px] leading-5 text-slate-500">{metric.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
