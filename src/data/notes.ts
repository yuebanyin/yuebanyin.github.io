import type { Note } from './types'

export const notes: Note[] = [
  {
    id: 'ai-workflows',
    title: {
      'zh-CN': '让 AI 工作流从演示走向日常',
      en: 'Taking AI workflows from demo to daily use',
    },
    topic: { 'zh-CN': 'AI 工作流', en: 'AI workflows' },
    summary: {
      'zh-CN': '关于可靠性、评估与团队习惯的一些待整理思考。',
      en: 'Draft thoughts on reliability, evaluation, and team habits.',
    },
  },
  {
    id: 'frontend-architecture',
    title: {
      'zh-CN': '前端架构如何保持刚刚好',
      en: 'Keeping frontend architecture just right',
    },
    topic: { 'zh-CN': '软件工程', en: 'Engineering' },
    summary: {
      'zh-CN': '在清晰边界与过度抽象之间，寻找更适合团队的平衡。',
      en: 'Finding a balance between clear boundaries and over-abstraction.',
    },
  },
]
