import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export type AppLocale = 'en' | 'ar'

type LocaleState = {
  locale: AppLocale
  setLocale: (locale: AppLocale) => void
}

export const useLocaleStore = create<LocaleState>()(
  persist(
    (set) => ({
      locale: 'en',
      setLocale: (locale) => {
        document.documentElement.lang = locale
        document.documentElement.dir = locale === 'ar' ? 'rtl' : 'ltr'
        set({ locale })
      },
    }),
    {
      name: 'kloudspot-locale',
      onRehydrateStorage: () => (state) => {
        if (!state) return
        const locale = state.locale === 'ar' ? 'ar' : 'en'
        if (state.locale !== locale) state.setLocale(locale)
        document.documentElement.lang = locale
        document.documentElement.dir = locale === 'ar' ? 'rtl' : 'ltr'
      },
    },
  ),
)
