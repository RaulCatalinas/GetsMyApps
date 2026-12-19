// Types
import { Locale } from '@/types/locales'

// UI
import { ui } from './ui'

export function useTranslations(locale: Locale) {
  return function t(key: keyof (typeof ui)[Locale.EN]) {
    return ui[locale][key]
  }
}

export function getLocale(locale?: string): Locale {
  return Object.values(Locale).includes(locale as Locale)
    ? (locale as Locale)
    : Locale.EN
}
