import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Site } from '../types/api'

type UiState = {
  sites: Site[]
  selectedSiteId: string | null
  setSites: (sites: Site[]) => void
  setSelectedSiteId: (siteId: string) => void
}

export const useUiStore = create<UiState>()(
  persist(
    (set) => ({
      sites: [],
      selectedSiteId: null,
      setSites: (sites) =>
        set((state) => ({
          sites,
          selectedSiteId:
            state.selectedSiteId && sites.some((s) => s.siteId === state.selectedSiteId)
              ? state.selectedSiteId
              : (sites[0]?.siteId ?? null),
        })),
      setSelectedSiteId: (siteId) => set({ selectedSiteId: siteId }),
    }),
    { name: 'kloudspot-ui', partialize: (s) => ({ selectedSiteId: s.selectedSiteId }) },
  ),
)
