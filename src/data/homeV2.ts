export const heroMetrics = [
  { value: '2', label: '完整 AI 应用' },
  { value: '14+', label: 'Agent Tools' },
  { value: 'RAG', label: '三层检索' },
  { value: 'FastAPI + React', label: '全栈交付' },
]

export const featuredProjects = [
  {
    slug: 'ai-data-analyst',
    title: '智析 AI Data Analyst',
    subtitle: 'AI Agent 数据分析助手',
    positioning: '上传数据后，用自然语言完成数据探索、统计分析和图表生成。',
    screenshot: '/screenshots/aidata-dashboard.png',
    screenshotAlt: 'AI Data Analyst 数据上传和质量报告界面',
    productIntro:
      '面向非技术用户的数据分析产品，将数据清洗、统计分析和可视化封装成 Agent 可调用工具，让用户通过对话完成一次完整分析流程。',
    capabilities: [
      '14 个分析工具覆盖统计、聚合、异常检测和图表生成',
      'LangGraph Agent 根据用户意图自动选择工具并组织多步分析',
      'SSE 流式反馈工具调用过程，让 AI 执行链路可见',
    ],
    decisions: [
      '使用 Tool Calling 约束 Agent 行为，避免直接生成不可控 pandas 代码',
      '选择 SSE 而不是 WebSocket，因为场景以服务端单向推送为主',
    ],
    githubUrl: 'https://github.com/SiHuoqwq/ai-data-analyst',
    caseStudyUrl: '/projects/ai-data-analyst',
  },
  {
    slug: 'rag-notebook',
    title: 'KnowledgeFlow AI',
    subtitle: 'RAG 智能知识助手',
    positioning: '上传文档后，构建可检索、可追问、可沉淀的个人知识库。',
    screenshot: '/screenshots/rag-search.png',
    screenshotAlt: 'RAG Notebook 语义搜索和问答结果界面',
    productIntro:
      '面向个人文档管理和知识检索的 RAG 产品，支持文档解析、语义检索、混合召回、智能问答和 Agent 笔记操作。',
    capabilities: [
      '文档解析、分块、向量化、ChromaDB 持久化形成完整 RAG Pipeline',
      'Hybrid Search 结合语义检索和 BM25，提高召回覆盖和关键词命中',
      'Agent 模式支持搜索、创建、更新笔记和知识库问答',
    ],
    decisions: [
      '本地 BGE Embedding 降低 API 成本，并适配中文检索场景',
      'SQLite + ChromaDB 双写，兼顾结构化查询和语义检索',
    ],
    githubUrl: 'https://github.com/SiHuoqwq/rag-notebook',
    caseStudyUrl: '/projects/rag-notebook',
  },
]

export const capabilities = [
  {
    title: 'AI Agent',
    description: '构建多工具调用和任务编排系统',
    proof: '用 LangGraph 管理 Agent 推理循环，让自然语言需求转化为稳定工具执行。',
  },
  {
    title: 'RAG System',
    description: '实现知识库检索、Hybrid Search、Rerank',
    proof: '从文档解析到向量存储、混合召回和生成回答，完整搭建 RAG 流程。',
  },
  {
    title: 'Backend',
    description: '设计 FastAPI API 和数据架构',
    proof: '实现 REST API、SSE 流式端点、SQLite 数据持久化和服务层抽象。',
  },
  {
    title: 'Frontend',
    description: '实现 React 产品交互',
    proof: '将 AI 工具调用、检索结果、图表和对话过程转化为可理解的产品界面。',
  },
]

export const engineeringEvidence = [
  {
    title: 'SSE 流式响应',
    detail: '用于实时展示 AI 输出、工具调用和图表生成状态，让等待过程可感知。',
  },
  {
    title: 'Provider 抽象',
    detail: '通过统一 LLM 接口降低模型切换成本，让业务逻辑不绑定单一服务商。',
  },
  {
    title: 'Docker 部署',
    detail: '为 RAG Notebook 准备容器化运行方式，降低环境差异带来的部署成本。',
  },
  {
    title: '测试',
    detail: '使用 pytest / pytest-asyncio 验证后端服务、工具调用和异步逻辑。',
  },
  {
    title: '数据库设计',
    detail: '使用 SQLite 管理对话、笔记和结构化记录，并配合 ChromaDB 支持语义检索。',
  },
]
