import { useRef, useState } from 'react'
import type { Site } from '../types/api'
import { useClickOutside } from '../hooks/useClickOutside'
import { useT } from '../i18n/useT'
import { ChevronDownIcon, PinIcon } from './icons'

type SiteSelectProps = {
  sites: Site[]
  value: string | null
  onChange: (siteId: string) => void
}

export function SiteSelect({ sites, value, onChange }: SiteSelectProps) {
  const t = useT()
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const selected = sites.find((s) => s.siteId === value) ?? sites[0] ?? null

  useClickOutside(rootRef, open, () => setOpen(false))

  return (
    <div className={`site-select${open ? ' is-open' : ''}`} ref={rootRef}>
      <button
        type="button"
        className="site-select__trigger"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={t('site.select')}
        title={selected ? `${selected.name} (${selected.timezone})` : t('site.select')}
        onClick={() => setOpen((v) => !v)}
      >
        <PinIcon />
        <span className="site-select__label">{selected?.name ?? t('site.select')}</span>
        <ChevronDownIcon className="site-select__chevron" />
      </button>

      {open && (
        <ul className="site-select__menu" role="listbox" aria-label={t('site.sites')}>
          {sites.map((site) => (
            <li key={site.siteId}>
              <button
                type="button"
                role="option"
                aria-selected={site.siteId === selected?.siteId}
                className={site.siteId === selected?.siteId ? 'is-active' : undefined}
                title={`${site.name} · ${site.timezone}`}
                onClick={() => {
                  onChange(site.siteId)
                  setOpen(false)
                }}
              >
                <span className="site-select__name">{site.name}</span>
                <span className="site-select__meta">
                  {site.city ? `${site.city} · ` : ''}
                  {site.timezone}
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
