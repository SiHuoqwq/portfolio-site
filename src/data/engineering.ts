import type { EngineeringModule } from '../types'

export const engineeringModules: EngineeringModule[] = [
  {
    id: 'agent-workflow',
    title: 'Agent 工作流设计',
    architectureType: 'agent',
    description:
      '使用 LangGraph StateGraph 管理 Agent 推理循环与工具编排。每个请求经 Agent 节点分析意图、选择工具，执行结果回传后进行下一步决策。选择 StateGraph 而非 AgentExecutor，因为其 Node-Edge 模型提供了更清晰的状态管理和调试能力。',
  },
  {
    id: 'rag-pipeline',
    title: 'RAG 检索增强生成流程',
    architectureType: 'rag',
    description:
      '实现完整 RAG Pipeline：文档分块 → BGE 本地向量嵌入 → ChromaDB 存储。查询时采用语义检索与 BM25 关键词检索混合排序，兼顾语义相关性和精确匹配。本地 Embedding 方案在中文场景下延迟和成本更优。',
  },
  {
    id: 'fullstack-architecture',
    title: 'AI 应用的全栈架构实践',
    architectureType: 'fullstack',
    description:
      '两个项目采用统一全栈架构：React 前端通过 SSE 流式展示 AI 响应；FastAPI 提供 REST API 和流式端点；AI 逻辑层封装为独立 Service，通过抽象基类预留 LLM Provider 切换能力。实时通信选择 SSE 而非 WebSocket，单向推送场景下更轻量。',
  },
]
