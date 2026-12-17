import { useLocaleStore } from '../stores/localeStore'
import { messages, type MessageKey } from './messages'

export function useT() {
  const locale = useLocaleStore((s) => s.locale)
  const catalog = locale === 'en' || locale === 'ar' ? messages[locale] : messages.en
  return (key: MessageKey) => catalog[key] ?? messages.en[key] ?? key
}

export function tStatic(locale: 'en' | 'ar', key: MessageKey) {
  return messages[locale][key] ?? messages.en[key] ?? key
}