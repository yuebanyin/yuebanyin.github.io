import type { Capability } from './types'

export const capabilities: Capability[] = [
  {
    title: { 'zh-CN': '工程实现与产品交付', en: 'Engineering & delivery' },
    description: {
      'zh-CN':
        '6 年软件研发，以 React / TypeScript 为主线；参与企业级 AI 助手从 0 到 1 全栈交付与国际化产品性能优化。',
      en: 'Six years in software engineering, primarily with React and TypeScript; contributed to 0-to-1 delivery of an enterprise AI assistant and performance work on international products.',
    },
    tags: ['React', 'TypeScript', 'Product delivery'],
  },
  {
    title: { 'zh-CN': 'AI Agent 评测工程', en: 'AI agent evaluation' },
    description: {
      'zh-CN':
        '参与 Terminal-Bench 2 Build 与 Sanity Check Pipeline、多模型横评和 Case 扩展；关注用例可执行、结果可验证。',
      en: 'Contributed to Terminal-Bench 2 build and sanity-check pipelines, multi-model evaluation, and case extensions, with a focus on executable cases and verifiable results.',
    },
    tags: ['Benchmarks', 'Case analysis', 'Quality gates'],
  },
  {
    title: { 'zh-CN': '技术转译与协作', en: 'Technical translation' },
    description: {
      'zh-CN':
        '把复杂需求梳理成用户任务、边界条件和验收点；以工程实现为底座，持续探索 AI 产品与技术内容。',
      en: 'Translate complex needs into user tasks, constraints, and acceptance criteria, extending an engineering foundation into AI product work and technical communication.',
    },
    tags: ['Task design', 'Acceptance', 'Documentation'],
  },
]
