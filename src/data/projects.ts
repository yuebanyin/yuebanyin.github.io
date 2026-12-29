import type { Project } from './types'

export const projects: Project[] = [
  {
    id: 'stream-chat',
    name: 'StreamChat',
    category: { 'zh-CN': 'AI · 开源项目', en: 'AI · Open source' },
    description: {
      'zh-CN': '面向开发者的 AI 聊天工作台，支持流式响应与丰富 Markdown。',
      en: 'A developer-first AI chat workspace with streaming and rich Markdown.',
    },
    context: {
      'zh-CN': '把流式对话与 Markdown 内容呈现在同一个面向开发者的工作台中。',
      en: 'Combines streaming conversations and rich Markdown in a developer workspace.',
    },
    role: {
      'zh-CN': '个人项目 · 方案与实现',
      en: 'Personal project · Product and implementation',
    },
    highlights: [
      {
        'zh-CN': '对话内容以流式方式呈现，保留实时交互感。',
        en: 'Presents responses as they stream for a more immediate interaction.',
      },
      {
        'zh-CN': '支持丰富 Markdown 展示，适合阅读结构化回答。',
        en: 'Renders rich Markdown for structured, readable answers.',
      },
    ],
    stack: ['AI chat', 'Streaming', 'Markdown'],
    href: 'https://github.com/yuebanyin/stream-chat-agent',
    status: { 'zh-CN': '持续探索', en: 'Exploring' },
  },
  {
    id: 'evallens',
    name: 'evallens',
    category: { 'zh-CN': 'AI · 工程工具', en: 'AI · Engineering tool' },
    description: {
      'zh-CN':
        '本地运行的 LLM benchmark playground，用自己的任务比较与审视模型表现。',
      en: 'A local-first LLM benchmark playground for comparing behavior on your own tasks.',
    },
    context: {
      'zh-CN':
        '无需机器学习背景，也能在自己的任务上运行、比较和审计 LLM 表现。',
      en: 'Lets people run, compare, and audit LLM behavior without an ML background.',
    },
    role: {
      'zh-CN': '个人项目 · 方案与实现',
      en: 'Personal project · Product and implementation',
    },
    highlights: [
      {
        'zh-CN': '围绕自定义任务运行 benchmark，比较不同模型的表现。',
        en: 'Runs benchmarks against custom tasks to compare model behavior.',
      },
      {
        'zh-CN': '本地优先设计，强调对评估过程的检查与审视。',
        en: 'Local-first by design, with an emphasis on inspecting results.',
      },
    ],
    stack: ['Local-first', 'LLM evaluation', 'Benchmarks'],
    href: 'https://github.com/yuebanyin/evallens',
    status: { 'zh-CN': '持续探索', en: 'Exploring' },
  },
  {
    id: 'engineering-notes',
    name: 'Engineering Notes',
    category: { 'zh-CN': '写作 · 方法沉淀', en: 'Writing · Practice' },
    description: {
      'zh-CN': '关于工程实践、协作与 AI 工作流的持续记录。',
      en: 'Ongoing notes on engineering, collaboration, and AI workflows.',
    },
    context: {
      'zh-CN': '整理值得复用的经验与问题，后续可扩展为 MDX 文章。',
      en: 'A home for reusable lessons, ready to grow into MDX articles.',
    },
    role: {
      'zh-CN': '持续写作',
      en: 'Ongoing writing',
    },
    highlights: [
      {
        'zh-CN': '文章列表与详情页接口已预留，内容将在准备好后发布。',
        en: 'The list and detail-page structure is ready for future posts.',
      },
    ],
    stack: ['Notes', 'MDX-ready'],
    status: { 'zh-CN': '即将整理', en: 'Coming soon' },
  },
]
