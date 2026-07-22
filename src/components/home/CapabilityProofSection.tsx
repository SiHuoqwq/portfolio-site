const capabilities = [
  {
    title: 'AI Agent',
    stack: 'LangGraph + Tool Calling',
    proof: '把自然语言需求拆解为可控工具调用，完成数据分析、图表生成和多步推理。',
  },
  {
    title: 'RAG System',
    stack: 'Hybrid Retrieval + Reranking',
    proof: '实现文档解析、向量化、BM25 关键词召回、语义检索和重排序流程。',
  },
  {
    title: 'Backend',
    stack: 'FastAPI + Database',
    proof: '设计 REST API、SSE 流式接口、SQLite 持久化和向量数据库存储。',
  },
  {
    title: 'Product Delivery',
    stack: 'React + TypeScript + SSE',
    proof: '把 AI 能力做成可交互前端，呈现工具调用过程、问答结果和产品截图。',
  },
]

export default function CapabilityProofSection() {
  return (
    <section id="capabilities" className="mx-auto w-full max-w-[1280px] scroll-mt-24 px-6 md:px-12">
      <div className="grid gap-6 lg:grid-cols-[320px_minmax(0,1fr)] lg:items-start">
        <div>
          <div className="text-[13px] font-semibold text-blue-700">Capability proof</div>
          <h2 className="mt-3 text-[30px] font-semibold tracking-tight text-slate-950 md:text-[36px]">
            能力不是标签，是交付证据
          </h2>
          <p className="mt-4 text-[16px] leading-7 text-slate-600">
            面向 AI 应用开发岗位，我把能力拆成招聘者能快速判断的四类工程证明。
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {capabilities.map((item) => (
            <div key={item.title} className="rounded-[8px] border border-slate-200 bg-white p-5 shadow-sm">
              <div className="text-[18px] font-semibold text-slate-950">{item.title}</div>
              <div className="mt-2 text-[13px] font-semibold text-blue-700">{item.stack}</div>
              <p className="mt-3 text-[14px] leading-6 text-slate-600">{item.proof}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
