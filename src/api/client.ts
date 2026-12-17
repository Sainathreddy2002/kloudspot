import axios from 'axios'
import { queryClient } from '../queryClient'
import { useAuthStore } from '../stores/authStore'
import { useLiveStore } from '../stores/liveStore'

/** Empty = same-origin (Vite/Netlify/Vercel proxy). Avoids browser CORS in local dev. */
const baseURL = import.meta.env.VITE_API_BASE_URL ?? ''

export const api = axios.create({
  baseURL,
  headers: { 'Content-Type': 'application/json' },
})

api.interceptors.request.use((config) => {
  const token = useAuthStore.getState().token
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      useLiveStore.getState().reset()
      useAuthStore.getState().logout()
      queryClient.clear()
    }
    return Promise.reject(error)
  },
)
