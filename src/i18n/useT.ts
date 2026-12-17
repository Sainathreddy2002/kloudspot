import { useLocaleStore } from '../stores/localeStore'
import { messages, type MessageKey } from './messages'

export function useT() {
  const locale = useLocaleStore((s) => s.locale)
  return (key: MessageKey) => messages[locale][key] ?? messages.en[key] ?? key
}

export function tStatic(locale: 'en' | 'ar', key: MessageKey) {
  return messages[locale][key] ?? messages.en[key] ?? key
}
