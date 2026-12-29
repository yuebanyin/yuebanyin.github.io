import type { Capability } from './types'

export const capabilities: Capability[] = [
  {
    title: { 'zh-CN': '软件工程', en: 'Software engineering' },
    description: {
      'zh-CN': '从清晰的前端架构出发，把复杂需求拆成可靠、易维护的产品体验。',
      en: 'Turning complex requirements into reliable, maintainable product experiences.',
    },
    tags: ['Frontend', 'TypeScript', 'Architecture'],
  },
  {
    title: { 'zh-CN': 'AI 工作流', en: 'AI workflows' },
    description: {
      'zh-CN': '关注 AI 能力如何进入真实工作流，并用可验证的方式改善交付。',
      en: 'Bringing AI into real workflows and measuring its impact on delivery.',
    },
    tags: ['LLM', 'Agents', 'Evaluation'],
  },
  {
    title: { 'zh-CN': '产品协作', en: 'Product collaboration' },
    description: {
      'zh-CN': '在产品、设计与工程之间对齐问题，让方案自然落到可用的细节。',
      en: 'Aligning product, design, and engineering around useful details.',
    },
    tags: ['Delivery', 'Product thinking', 'Teamwork'],
  },
]
