export type Locale = 'zh-CN' | 'en'

export interface LocalizedText {
  'zh-CN': string
  en: string
}

export interface NavigationItem {
  label: LocalizedText
  href: string
}

export interface Capability {
  title: LocalizedText
  description: LocalizedText
  tags: string[]
}

export interface Project {
  id: string
  name: string
  category: LocalizedText
  description: LocalizedText
  context: LocalizedText
  role: LocalizedText
  highlights: LocalizedText[]
  stack: string[]
  href?: string
  status: LocalizedText
}

export interface Note {
  id: string
  title: LocalizedText
  topic: LocalizedText
  excerpt: LocalizedText
  materialType: LocalizedText
  sourceLabel: LocalizedText
  sourceUrl: string
  diagramSteps: LocalizedText[]
}

export interface SocialLink {
  label: string
  href: string
}
