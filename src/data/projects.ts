import type { Project } from './types'

export const projects: Project[] = [
  {
    id: 'stream-chat',
    name: 'StreamChat',
    category: { 'zh-CN': 'AI · 开源项目', en: 'AI · Open source' },
    description: {
      'zh-CN': '围绕对话式 AI 体验展开的个人项目。',
      en: 'A personal project exploring conversational AI experiences.',
    },
    context: {
      'zh-CN':
        '从真实使用场景出发，持续整理对话交互与 AI 能力结合时的工程问题。',
      en: 'Exploring engineering questions at the intersection of conversation UX and AI.',
    },
    role: {
      'zh-CN': '个人项目 · 方案与实现',
      en: 'Personal project · Product and implementation',
    },
    highlights: [
      {
        'zh-CN': '围绕可交互的对话体验组织功能与工程实现。',
        en: 'Organizes implementation around an interactive conversation experience.',
      },
      {
        'zh-CN': '项目细节持续演进，以仓库内容为准。',
        en: 'The project is evolving; see the repository for current details.',
      },
    ],
    stack: ['AI', 'TypeScript'],
    href: 'https://github.com/yuebanyin/stream-chat-agent',
    status: { 'zh-CN': '持续探索', en: 'Exploring' },
  },
  {
    id: 'evallens',
    name: 'evallens',
    category: { 'zh-CN': 'AI · 工程工具', en: 'AI · Engineering tool' },
    description: {
      'zh-CN': '聚焦 AI 应用评估与观察的工程实践。',
      en: 'An engineering experiment focused on evaluating AI applications.',
    },
    context: {
      'zh-CN': '让 AI 应用的表现更容易被检查与讨论，记录从实验到工程化的思考。',
      en: 'Making AI application behavior easier to inspect and discuss.',
    },
    role: {
      'zh-CN': '个人项目 · 方案与实现',
      en: 'Personal project · Product and implementation',
    },
    highlights: [
      {
        'zh-CN': '尝试把评估过程组织成更清晰、可复用的工作流。',
        en: 'Explores a clearer, reusable workflow for evaluation.',
      },
      {
        'zh-CN': '具体能力与用法请查看项目仓库。',
        en: 'See the repository for current capabilities and usage.',
      },
    ],
    stack: ['AI evaluation', 'Engineering'],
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
