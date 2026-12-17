import { create } from 'zustand'
import type { AlertEvent, LiveOccupancyEvent } from '../types/api'

type LiveState = {
  connected: boolean
  liveOccupancy: number | null
  occupancyByZone: Record<string, number>
  alerts: AlertEvent[]
  unreadCount: number
  setConnected: (connected: boolean) => void
  applyOccupancy: (event: LiveOccupancyEvent) => void
  pushAlert: (event: AlertEvent) => void
  markAlertsRead: () => void
  clearAlerts: () => void
  reset: () => void
}

export const useLiveStore = create<LiveState>((set) => ({
  connected: false,
  liveOccupancy: null,
  occupancyByZone: {},
  alerts: [],
  unreadCount: 0,
  setConnected: (connected) => set({ connected }),
  applyOccupancy: (event) =>
    set((state) => {
      const count = event.occupancy ?? event.count
      const zoneKey = event.zoneId ?? event.zone ?? event.floor
      const occupancyByZone = { ...state.occupancyByZone }
      if (zoneKey && typeof count === 'number') {
        occupancyByZone[zoneKey] = count
      }
      const siteTotal =
        typeof count === 'number' && !zoneKey
          ? count
          : Object.values(occupancyByZone).reduce((sum, n) => sum + n, 0)
      return {
        occupancyByZone,
        liveOccupancy:
          typeof count === 'number' && !zoneKey
            ? count
            : Object.keys(occupancyByZone).length
              ? siteTotal
              : state.liveOccupancy,
      }
    }),
  pushAlert: (event) =>
    set((state) => ({
      alerts: [{ ...event, receivedAt: Date.now() }, ...state.alerts].slice(0, 50),
      unreadCount: state.unreadCount + 1,
    })),
  markAlertsRead: () => set({ unreadCount: 0 }),
  clearAlerts: () => set({ alerts: [], unreadCount: 0 }),
  reset: () =>
    set({
      connected: false,
      liveOccupancy: null,
      occupancyByZone: {},
      alerts: [],
      unreadCount: 0,
    }),
}))
