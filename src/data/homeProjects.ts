export interface HomeProject {
  slug: string
  name: string
  productName: string
  roleName: string
  summary: string
  value: string
  outcome: string
  screenshot: string
  screenshotAlt: string
  capabilities: string[]
  techHighlights: string[]
  githubUrl: string
  caseStudyUrl: string
  accent: 'blue' | 'purple'
}

export const homeProjects: HomeProject[] = [
  {
    slug: 'ai-data-analyst',
    name: '智析 AI Data Analyst',
    productName: 'AI Agent 数据分析助手',
    roleName: '从数据上传到分析报告的一站式 Agent 产品',
    summary: '上传 CSV / Excel 后，用自然语言驱动 Agent 完成数据质量检查、统计分析、异常检测和图表生成。',
    value: '让非技术用户不用写 SQL 或 Python，也能完成一次完整的数据探索流程。',
    outcome: '独立完成前端界面、FastAPI 后端、LangGraph 工具编排、SSE 流式反馈和中文图表生成。',
    screenshot: '/screenshots/aidata-dashboard.png',
    screenshotAlt: 'AI Data Analyst 数据上传和质量报告界面',
    capabilities: [
      '14 个分析工具覆盖统计、聚合、异常检测和可视化',
      'Agent 根据用户意图自动选择工具并串联多步分析',
      '工具调用过程通过 SSE 实时反馈，增强 AI 执行透明度',
    ],
    techHighlights: ['LangGraph', 'FastAPI', 'SSE', 'React'],
    githubUrl: 'https://github.com/SiHuoqwq/ai-data-analyst',
    caseStudyUrl: '/projects/ai-data-analyst',
    accent: 'blue',
  },
  {
    slug: 'rag-notebook',
    name: 'KnowledgeFlow AI',
    productName: 'RAG 智能知识助手',
    roleName: '面向个人文档的语义检索与问答产品',
    summary: '上传文档后构建本地知识库，支持语义检索、智能问答、对话历史和 Agent 工具操作。',
    value: '把“文档搜索”升级为可追问、可管理、可沉淀的知识库问答体验。',
    outcome: '独立实现文档解析、BGE 本地向量化、ChromaDB 存储、混合检索和 Agent 笔记操作。',
    screenshot: '/screenshots/rag-search.png',
    screenshotAlt: 'RAG Notebook 语义搜索和问答结果界面',
    capabilities: [
      'HyDE + 语义检索 + BM25 混合检索，提高召回和关键词命中',
      '本地 Embedding + ChromaDB 持久化，兼顾中文效果和部署成本',
      'Agent 支持搜索、创建、更新笔记和知识库问答',
    ],
    techHighlights: ['RAG', 'Hybrid Retrieval', 'ChromaDB', 'FastAPI'],
    githubUrl: 'https://github.com/SiHuoqwq/rag-notebook',
    caseStudyUrl: '/projects/rag-notebook',
    accent: 'purple',
  },
]
