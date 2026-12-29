import type { LocalizedText, SocialLink } from './types'

export const siteConfig = {
  name: 'Danni Yin',
  nameZh: '殷丹玲',
  title: 'Software Engineer · AI Builder',
  seo: {
    title: 'Danni Yin — Software & AI',
    description:
      'Danni Yin（殷丹玲）的个人网站，记录软件工程、AI 工作流与产品实践。',
  },
  description: {
    'zh-CN': '关注软件工程、AI 工作流与产品实践。',
    en: 'Exploring software engineering, AI workflows, and product craft.',
  } satisfies LocalizedText,
  profile: {
    headline: [
      { 'zh-CN': '把复杂的想法，', en: 'Turning complex ideas' },
      { 'zh-CN': '做成清晰的产品。', en: 'into clear products.' },
    ],
    intro: {
      'zh-CN': '一名软件工程师，也在探索 AI 如何自然地进入真实工作。',
      en: 'A software engineer exploring how AI can fit naturally into real work.',
    },
    asideLabel: {
      'zh-CN': '一点关于我的工作',
      en: 'A little about my work',
    },
    asideCopy: {
      'zh-CN': '从工程质量到产品细节，在可交付与可持续之间寻找平衡。',
      en: 'Balancing craft and sustainability, from engineering quality to product detail.',
    },
    aboutTitle: {
      'zh-CN': '工程是起点，',
      en: 'Engineering is the starting point.',
    },
    aboutDescription: {
      'zh-CN': '我关心的不只是怎么实现，也包括为什么做、怎样让它长期好用。',
      en: 'I care not only about how to build, but why—and how to make it last.',
    },
    principle: {
      'zh-CN': '“做简单、耐用，也让人愿意使用的东西。”',
      en: '"Make things simple, durable, and worth using."',
    },
    contactTitle: {
      'zh-CN': '有想法，一起聊聊。',
      en: 'Have an idea? Let’s talk.',
    },
    contactDescription: {
      'zh-CN': '欢迎交流工程实践、AI 产品，或者你最近正在认真做的事。',
      en: 'Let’s talk about engineering, AI products, or whatever you’re building.',
    },
  },
  availability: {
    'zh-CN': '保持开放交流',
    en: 'Open to thoughtful conversations',
  } satisfies LocalizedText,
  yearsExperience: '6+',
  github: 'https://github.com/yuebanyin',
  email: '',
} as const

export const socialLinks: SocialLink[] = [
  { label: 'GitHub', href: siteConfig.github },
]
