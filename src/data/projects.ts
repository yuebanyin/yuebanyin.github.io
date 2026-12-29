import type { Project } from './types'

export const projects: Project[] = [
  {
    id: 'stream-chat',
    name: 'StreamChat',
    category: { 'zh-CN': 'AI · 开源项目', en: 'AI · Open source' },
    description: {
      'zh-CN': '个人 AI 对话工作台，聚焦流式响应与结构化内容的阅读体验。',
      en: 'A personal AI chat workspace focused on streaming responses and readable structured content.',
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
      'zh-CN': '本地运行的 LLM benchmark 工具，用自定义任务比较模型表现。',
      en: 'A local-first LLM benchmark tool for comparing models on custom tasks.',
    },
    context: {
      'zh-CN': '把评测任务、模型运行和结果对比放在一个本地优先的工作流中。',
      en: 'Brings evaluation tasks, model runs, and result comparison into a local-first workflow.',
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
]
