import { useEffect } from 'react'
import { useQuery } from '@tanstack/react-query'
import { fetchSites } from '../api/sites'
import { useAuthStore } from '../stores/authStore'
import { useUiStore } from '../stores/uiStore'

export function useSites() {
  const token = useAuthStore((s) => s.token)
  const setSites = useUiStore((s) => s.setSites)
  const selectedSiteId = useUiStore((s) => s.selectedSiteId)
  const sites = useUiStore((s) => s.sites)

  const query = useQuery({
    queryKey: ['sites'],
    queryFn: fetchSites,
    enabled: Boolean(token),
  })

  useEffect(() => {
    if (query.data) setSites(query.data)
  }, [query.data, setSites])

  const selectedSite = sites.find((s) => s.siteId === selectedSiteId) ?? sites[0] ?? null

  return { ...query, sites, selectedSite, selectedSiteId }
}
