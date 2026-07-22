import type { ProjectCardData, CaseStudyData } from '../types'

export const projectCards: ProjectCardData[] = [
  {
    slug: 'ai-data-analyst',
    name: '智析 AI Data Analyst',
    tagline: '基于 LLM Agent 的智能数据分析平台，用自然语言驱动数据分析。',
    goal: '让非技术用户通过自然语言完成数据探索、统计分析和图表生成，降低数据分析门槛。',
    capabilities: [
      'Agent 自动编排 — 14 个分析工具，Agent 根据用户意图自主选择和调用',
      '流式实时反馈 — SSE 推送，工具调用过程和执行结果对用户透明可见',
      '可视化引擎 — matplotlib + seaborn 图表生成，SimHei 中文字体无乱码',
    ],
    techTags: [
      { label: 'LangGraph', variant: 'agent' },
      { label: 'Agent', variant: 'agent' },
      { label: 'Tool Calling', variant: 'default' },
      { label: 'FastAPI', variant: 'default' },
      { label: 'React', variant: 'default' },
      { label: 'SSE', variant: 'default' },
    ],
    engineeringValue: '展示了 Agent 系统设计 + 前后端集成 + 流式交互的完整工程能力',
    architectureType: 'agent',
  },
  {
    slug: 'rag-notebook',
    name: 'KnowledgeFlow AI',
    tagline: '基于 RAG 的智能笔记助手，上传文档后进行语义检索与智能问答。',
    goal: '解决大量文档中的语义搜索问题——让"意思相近但用词不同"的内容也能被精准检索到。',
    capabilities: [
      '完整 RAG Pipeline — 文档分块 → BGE 向量嵌入 → ChromaDB 存储 → LLM 生成回答',
      '混合检索策略 — BM25 关键词检索 + 语义向量检索，兼顾精确匹配与语义召回',
      '对话管理系统 — 多轮对话持久化、首次提问自动生成标题',
    ],
    techTags: [
      { label: 'RAG', variant: 'rag' },
      { label: 'LangChain', variant: 'default' },
      { label: 'ChromaDB', variant: 'default' },
      { label: 'FastAPI', variant: 'default' },
      { label: 'Embedding', variant: 'default' },
    ],
    engineeringValue: '展示了 RAG 系统设计 + 混合检索策略 + 向量数据库 + 对话管理的工程实践',
    architectureType: 'rag',
  },
]

export const caseStudies: CaseStudyData[] = [
  {
    slug: 'ai-data-analyst',
    name: '智析 AI Data Analyst',
    subtitle: 'LLM Agent 驱动的智能数据分析平台',
    techTags: [
      { label: 'LangGraph', variant: 'agent' },
      { label: 'Agent', variant: 'agent' },
      { label: 'Tool Calling', variant: 'default' },
      { label: 'FastAPI', variant: 'default' },
      { label: 'React', variant: 'default' },
      { label: 'SSE', variant: 'default' },
    ],
    githubUrl: 'https://github.com/SiHuoqwq/ai-data-analyst',
    sections: [
      {
        id: '01',
        title: '项目概述',
        type: 'text',
        content: 'AI Data Analyst 是一个基于 LLM Agent 的智能数据分析平台。用户上传 CSV 或 Excel 数据后，通过自然语言与 AI 对话即可完成数据探索、统计分析和图表生成。\n\n平台内置 14 个分析工具，Agent 根据用户意图自动选择和编排工具调用，实现从"提出问题"到"得到分析结果"的完整闭环。',
      },
      {
        id: '02',
        title: '解决的问题',
        type: 'text',
        content: '传统数据分析存在几个痛点：非技术用户需要使用 SQL 或 Python 才能进行数据探索；数据清洗（缺失值、重复值、异常值）消耗大量时间；可视化需要手动编写 matplotlib 或 seaborn 代码。\n\nAI Data Analyst 将这些流程封装为 Agent 可调用的工具，用户只需用自然语言描述需求。',
      },
      {
        id: '03',
        title: '解决思路',
        type: 'architecture',
        architectureType: 'agent',
      },
      {
        id: '04',
        title: '系统架构',
        type: 'architecture',
        architectureType: 'fullstack',
      },
      {
        id: '05',
        title: '技术要点',
        type: 'text',
        content: '**Agent + Tool Calling**：使用 LangGraph StateGraph 管理 Agent 推理循环，14 个工具覆盖统计、聚合、分析和可视化四类操作。每次工具调用结果回传 Agent 节点进行下一步决策。\n\n**SSE 实时流式**：后端通过 FastAPI StreamingResponse 推送 text/tool/chart/done 四种 SSE 事件，前端逐字渲染 AI 回复，工具调用卡片和图表实时出现。\n\n**图表引擎**：基于 matplotlib + seaborn，支持柱状图、折线图、饼图、散点图、热力图。配置 SimHei 中文字体解决中文乱码问题。',
      },
      {
        id: '06',
        title: '关键设计选择',
        type: 'decisions',
        decisions: [
          {
            question: '为什么选择 LangGraph 而不是直接使用 LangChain AgentExecutor？',
            answer: 'StateGraph 提供了清晰的 Node-Edge 状态管理模型。每个工具调用结果回传 Agent 节点形成闭环，方便调试中间状态和后续扩展多步推理流程。AgentExecutor 的黑盒程度更高，不适合需要精细控制的分析场景。',
          },
          {
            question: '为什么使用 SSE 而不是 WebSocket？',
            answer: '当前场景是单向数据推送（服务端 → 客户端），不需要双向通信。SSE 基于 HTTP 协议，实现更简单，FastAPI 原生支持 StreamingResponse，无需引入额外的连接管理或心跳机制。',
          },
          {
            question: '为什么将 LLM Provider 设计为抽象层？',
            answer: '虽然当前只使用 DeepSeek，但通过 BaseLLM 抽象类和工厂函数，未来切换 OpenAI 或其他 Provider 只需实现接口，不改业务逻辑。这是一个低成本的前瞻性设计，MVP 阶段不影响开发效率。',
          },
        ],
      },
      {
        id: '07',
        title: '运行效果',
        type: 'demo',
        demoSteps: [
          { image: '/screenshots/aidata-dashboard.png', caption: '上传 CSV 文件 → 自动生成数据质量报告' },
          { image: '/screenshots/aidata-toolcalling.png', caption: '自然语言提问 → Agent 自动调用工具 → 流式返回结果' },
          { image: '/screenshots/aidata-chart.png', caption: '图表实时生成，中文标题正常显示' },
        ],
      },
    ],
  },
  {
    slug: 'rag-notebook',
    name: 'KnowledgeFlow AI',
    subtitle: '基于 RAG 的智能笔记助手',
    techTags: [
      { label: 'RAG', variant: 'rag' },
      { label: 'LangChain', variant: 'default' },
      { label: 'ChromaDB', variant: 'default' },
      { label: 'FastAPI', variant: 'default' },
      { label: 'Embedding', variant: 'default' },
    ],
    githubUrl: 'https://github.com/SiHuoqwq/rag-notebook',
    sections: [
      {
        id: '01',
        title: '项目概述',
        type: 'text',
        content: 'RAG Notebook 是一个基于检索增强生成（RAG）的智能笔记助手。用户上传文本文档后，系统将内容向量化存储，支持通过自然语言进行语义检索和智能问答。\n\n项目实现了完整的 RAG Pipeline：文档分块 → 向量嵌入 → 混合检索 → LLM 生成回答，并包含对话历史管理和自动标题生成功能。',
      },
      {
        id: '02',
        title: '解决的问题',
        type: 'text',
        content: '在大量文档中查找特定信息时，传统关键词搜索无法理解语义关联。例如搜索"机器学习应用"时，包含"深度学习在医疗影像中的实践"的段落不会被匹配到，尽管内容高度相关。\n\nRAG 技术通过向量嵌入将文本映射到语义空间，使得"意思相近但用词不同"的内容也能被检索到。',
      },
      {
        id: '03',
        title: '解决思路',
        type: 'architecture',
        architectureType: 'rag',
      },
      {
        id: '04',
        title: '系统架构',
        type: 'architecture',
        architectureType: 'fullstack',
      },
      {
        id: '05',
        title: '技术要点',
        type: 'text',
        content: '**文档处理与向量化**：文档上传后经文本分块处理（chunk_size=500, overlap=50），使用 BAAI/bge-small-zh-v1.5 模型进行本地向量嵌入，存入 ChromaDB 向量数据库。\n\n**混合检索策略**：查询阶段同时执行语义向量检索和 BM25 关键词检索，对两路结果进行加权排序。语义检索保证召回相关性，BM25 提升关键词匹配精度。\n\n**对话管理**：对话历史持久化到 SQLite，首次提问自动调用 LLM 生成 8 字以内标题。支持多轮对话上下文。',
      },
      {
        id: '06',
        title: '关键设计选择',
        type: 'decisions',
        decisions: [
          {
            question: '为什么选择本地 Embedding 而不是调用 API？',
            answer: 'BAAI/bge-small-zh-v1.5 在中文场景表现良好，且本地运行零延迟、零成本。对于 MVP 阶段的数据量级（数百个文档块），本地模型完全够用。如果未来扩展到百万级文档，可以迁移到云端 Embedding API。',
          },
          {
            question: '为什么引入 BM25 关键词检索？',
            answer: '纯向量检索在某些场景下会漏掉精确关键词匹配。例如用户搜索"合同编号 CN-2024-001"时，向量检索可能返回语义相关但不包含该编号的文档。BM25 作为稀疏检索的补充，保证专有名词和编号的精确命中。',
          },
          {
            question: '为什么选择 ChromaDB？',
            answer: 'ChromaDB 是轻量级向量数据库，Python 原生支持，零配置启动。适合 MVP 阶段的嵌入式部署——不需要单独的服务进程，数据持久化到本地文件。与项目"简单可运行"的定位一致。',
          },
        ],
      },
      {
        id: '07',
        title: '运行效果',
        type: 'demo',
        demoSteps: [
          { image: '/screenshots/rag-main.png', caption: '上传文档 → 文档列表展示' },
          { image: '/screenshots/rag-search.png', caption: '自然语言提问 → 语义检索 → LLM 生成回答' },
          { image: '/screenshots/rag-history.png', caption: '对话历史管理，自动标题生成' },
        ],
      },
    ],
  },
]
