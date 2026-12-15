import { queryClient } from '../queryClient'
import { useAuthStore } from '../stores/authStore'
import { useLiveStore } from '../stores/liveStore'

/** Clears JWT session, live socket state, and cached API data. */
export function logoutEverywhere() {
  useLiveStore.getState().reset()
  useAuthStore.getState().logout()
  queryClient.clear()
}
