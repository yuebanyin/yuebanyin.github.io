import type { Locale, LocalizedText } from '@/data/types'

export const defaultLocale: Locale = 'zh-CN'

export function text(
  value: LocalizedText,
  locale: Locale = defaultLocale,
): string {
  return value[locale]
}
