import { api } from './client'
import type { Site } from '../types/api'

export async function fetchSites(): Promise<Site[]> {
  const { data } = await api.get<Site[] | { sites?: Site[]; data?: Site[] }>('/api/sites')
  if (Array.isArray(data)) return data
  if (Array.isArray(data.sites)) return data.sites
  if (Array.isArray(data.data)) return data.data
  return []
}

export async function fetchSite(id: string): Promise<Site> {
  const { data } = await api.get<Site>(`/api/sites/${id}`)
  return data
}
