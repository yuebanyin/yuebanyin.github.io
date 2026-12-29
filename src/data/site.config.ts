import type { LocalizedText, SocialLink } from './types'

export const siteConfig = {
  name: 'Danni Yin',
  nameZh: '殷丹玲',
  title: 'Software Engineer · AI Builder',
  seo: {
    title: 'Danni Yin — Software Engineering & AI Evaluation',
    description:
      'Danni Yin（殷丹玲），软件工程师。关注 AI Agent 评测、工程交付与可验证的产品实践。',
  },
  description: {
    'zh-CN': '软件工程、AI Agent 评测与可验证的产品交付。',
    en: 'Software engineering, AI agent evaluation, and verifiable product delivery.',
  } satisfies LocalizedText,
  profile: {
    headline: [
      { 'zh-CN': '把复杂技术，', en: 'Making complex systems' },
      { 'zh-CN': '变成可验证的交付。', en: 'clear and verifiable.' },
    ],
    intro: {
      'zh-CN':
        '有 6 年软件研发经验，做过企业级 AI 应用和国际化产品交付，也参与 AI Agent 评测工程。',
      en: 'Six years in software engineering, with enterprise AI delivery, international products, and hands-on contribution to AI agent evaluation.',
    },
    asideLabel: {
      'zh-CN': '我的工作主线',
      en: 'My throughline',
    },
    asideCopy: {
      'zh-CN':
        '把需求拆成用户任务、工程实现和验收标准，让交付能运行，也能验证。',
      en: 'Turning needs into user tasks, implementations, and acceptance criteria so delivery can be both usable and verifiable.',
    },
    aboutTitle: {
      'zh-CN': '工程是底座，',
      en: 'Engineering is the foundation.',
    },
    aboutDescription: {
      'zh-CN':
        '从软件交付到 AI Agent 评测，我关注需求、系统行为与验收证据如何连在一起。',
      en: 'From software delivery to AI agent evaluation, I connect user needs, system behavior, and evidence of quality.',
    },
    principle: {
      'zh-CN': '先定义怎么验证，再判断结果是否可靠。',
      en: 'Define how to verify it before deciding whether it is reliable.',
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
  email: 'y370900736@163.com',
} as const

export const socialLinks: SocialLink[] = [
  { label: 'GitHub', href: siteConfig.github },
]
