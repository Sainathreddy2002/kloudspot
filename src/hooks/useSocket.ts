import { useEffect } from 'react'
import { io, type Socket } from 'socket.io-client'
import { useAuthStore } from '../stores/authStore'
import { useLiveStore } from '../stores/liveStore'
import type { AlertEvent, LiveOccupancyEvent } from '../types/api'

let socket: Socket | null = null

export function useSocket() {
  const token = useAuthStore((s) => s.token)
  const setConnected = useLiveStore((s) => s.setConnected)
  const applyOccupancy = useLiveStore((s) => s.applyOccupancy)
  const pushAlert = useLiveStore((s) => s.pushAlert)
  const reset = useLiveStore((s) => s.reset)

  useEffect(() => {
    if (!token) {
      socket?.disconnect()
      socket = null
      reset()
      return
    }

    // Empty env → same origin so Vite proxies /socket.io (no CORS).
    const url = import.meta.env.VITE_SOCKET_URL || undefined

    socket = io(url, {
      path: '/socket.io',
      transports: ['websocket', 'polling'],
      auth: { token },
      query: { token },
    })

    socket.on('connect', () => setConnected(true))
    socket.on('disconnect', () => setConnected(false))
    socket.on('connect_error', () => setConnected(false))

    socket.on('alert', (data: AlertEvent) => pushAlert(data))
    socket.on('live_occupancy', (data: LiveOccupancyEvent) => applyOccupancy(data))

    return () => {
      socket?.disconnect()
      socket = null
      reset()
    }
  }, [token, setConnected, applyOccupancy, pushAlert, reset])
}
