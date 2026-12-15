import { api } from './client'
import type { Site } from '../types/api'

export async function fetchSites(): Promise<Site[]> {
  const { data } = await api.get<Site[]>('/api/sites')
  return data
}

export async function fetchSite(id: string): Promise<Site> {
  const { data } = await api.get<Site>(`/api/sites/${id}`)
  return data
}
