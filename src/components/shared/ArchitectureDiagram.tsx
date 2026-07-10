type Preset = 'agent' | 'rag' | 'fullstack'
type Size = 'xs' | 'sm' | 'md' | 'lg'

interface Props {
  type: Preset
  size?: Size
}

function Node({ label, sub, size }: { label: string; sub?: string; size?: Size }) {
  const isXs = size === 'xs'
  return (
    <div className={`flex flex-col items-center rounded-lg bg-bg-primary border border-bg-border text-text-primary font-medium whitespace-nowrap ${
      isXs ? 'px-2 py-1 text-[11px]' : 'px-4 py-3 text-[13px]'
    }`}>
      {label}
      {sub && <span className={`text-text-muted mt-0.5 ${isXs ? 'text-[10px]' : 'text-[11px]'}`}>{sub}</span>}
    </div>
  )
}

function ArrowDown({ size }: { size?: Size }) {
  return <div className={`text-accent leading-none my-0.5 ${size === 'xs' ? 'text-xs' : 'text-sm'}`}>↓</div>
}

function ArrowRight({ size }: { size?: Size }) {
  return <div className={`text-accent leading-none mx-0.5 ${size === 'xs' ? 'text-xs' : 'text-sm'}`}>→</div>
}

export default function ArchitectureDiagram({ type, size = 'md' }: Props) {
  const pad = size === 'xs' ? 'p-2' : size === 'sm' ? 'p-4' : size === 'lg' ? 'p-10' : 'p-6'
  const gap = size === 'xs' ? 'gap-1' : size === 'sm' ? 'gap-2' : 'gap-3'
  const isXs = size === 'xs'
  const s = size

  return (
    <div className={`${pad} rounded-xl bg-bg-surface border border-bg-border`}>
      {type === 'agent' && (
        <div className={`flex flex-col items-center ${gap}`}>
          <Node label="User Input" sub="自然语言" size={s} />
          <ArrowDown size={s} />
          <Node label="LangGraph Agent" sub="状态管理 · 路由决策" size={s} />
          <ArrowDown size={s} />
          <div className="flex flex-wrap justify-center gap-2">
            <Node label="统计" size={s} /><Node label="聚合" size={s} /><Node label="分析" size={s} /><Node label="可视化" size={s} />
          </div>
          <span className={`text-text-muted ${isXs ? 'text-[10px]' : 'text-[11px]'}`}>14 Analysis Tools</span>
          <ArrowDown size={s} />
          <Node label="SSE Streaming" sub="实时推送到前端" size={s} />
        </div>
      )}

      {type === 'rag' && (
        <div className={`flex flex-col items-center ${gap}`}>
          <div className="flex items-center flex-wrap justify-center gap-1">
            <Node label="Document" size={s} />
            <ArrowRight size={s} />
            <Node label="Chunk" size={s} />
            <ArrowRight size={s} />
            <Node label="Embed" sub="BGE" size={s} />
            <ArrowRight size={s} />
            <Node label="Store" sub="ChromaDB" size={s} />
          </div>
          <ArrowDown size={s} />
          <div className="flex items-center flex-wrap justify-center gap-1">
            <Node label="Question" size={s} />
            <ArrowRight size={s} />
            <Node label="Retrieve" sub="Semantic + BM25" size={s} />
            <ArrowRight size={s} />
            <Node label="Generate" sub="LLM" size={s} />
            <ArrowRight size={s} />
            <Node label="Answer" size={s} />
          </div>
        </div>
      )}

      {type === 'fullstack' && (
        <div className={`flex flex-col items-center ${gap}`}>
          <Node label="React Frontend" sub="TypeScript · Tailwind · SSE" size={s} />
          <ArrowDown size={s} />
          <Node label="FastAPI" sub="REST API · StreamingResponse" size={s} />
          <ArrowDown size={s} />
          <div className={`flex items-center ${gap} flex-wrap justify-center`}>
            <Node label="Agent / RAG" sub="LangGraph · LangChain" size={s} />
            <span className={`text-text-muted ${isXs ? 'text-[10px]' : 'text-[11px]'}`}>AI Logic</span>
          </div>
          <ArrowDown size={s} />
          <div className="flex flex-wrap justify-center gap-2">
            <Node label="SQLite" sub="对话持久化" size={s} />
            <Node label="ChromaDB" sub="向量存储" size={s} />
          </div>
        </div>
      )}
    </div>
  )
}
