import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { useT } from '../i18n/useT'
import { useLiveStore } from '../stores/liveStore'
import { useSites } from '../hooks/useSites'
import { useUiStore } from '../stores/uiStore'
import type { AlertEvent } from '../types/api'
import { formatInTimezone } from '../utils/time'
import { BellIcon, CloseIcon, PinIcon } from './icons'

function labelOf(value: unknown): string {
  if (value == null || value === '') return ''
  return String(value)
}

function alertTitle(alert: AlertEvent, fallback: string) {
  const person = labelOf(alert.personName ?? alert.name ?? alert.visitor)
  const action = labelOf(alert.action ?? alert.type)
  if (person && action) return `${person} ${action}`
  return person || action || fallback
}

function alertZone(alert: AlertEvent) {
  return labelOf(alert.zoneName ?? alert.zone ?? alert.zoneId)
}

function alertTime(alert: AlertEvent, timezone?: string) {
  const value = alert.timestamp ?? alert.time ?? alert.receivedAt
  if (value == null || value === '') return ''
  if (typeof value === 'number' || typeof value === 'string') {
    return formatInTimezone(value, timezone, 'DD/MM/YYYY HH:mm:ss')
  }
  return ''
}

function severityTone(value: string) {
  const severity = value.toLowerCase()
  if (severity === 'high' || severity === 'critical') return 'is-high'
  if (severity === 'medium' || severity === 'med') return 'is-medium'
  if (severity === 'low') return 'is-low'
  return ''
}

export function NotificationBell() {
  const t = useT()
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const alerts = useLiveStore((s) => s.alerts)
  const unreadCount = useLiveStore((s) => s.unreadCount)
  const connected = useLiveStore((s) => s.connected)
  const markAlertsRead = useLiveStore((s) => s.markAlertsRead)
  const clearAlerts = useLiveStore((s) => s.clearAlerts)
  const selectedSiteId = useUiStore((s) => s.selectedSiteId)
  const { selectedSite } = useSites()
  const timezone = selectedSite?.timezone

  const close = useCallback(() => setOpen(false), [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open, close])

  const visible = selectedSiteId
    ? alerts.filter((a) => {
        const site = labelOf(a.siteId ?? a.site)
        return !site || site === selectedSiteId
      })
    : alerts

  function toggle() {
    const next = !open
    setOpen(next)
    if (next) markAlertsRead()
  }

  return (
    <div className={`notify${open ? ' is-open' : ''}`} ref={rootRef}>
      <button
        type="button"
        className="topbar__bell"
        aria-label={t('lang.notifications')}
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={toggle}
      >
        <BellIcon />
        {unreadCount > 0 && <span className="topbar__dot" />}
      </button>

      {open &&
        createPortal(
          <div className="notify-drawer">
            <button
              type="button"
              className="notify-drawer__backdrop"
              aria-label={t('notify.close')}
              onClick={close}
            />
            <aside
              className="notify-drawer__panel"
              role="dialog"
              aria-modal="true"
              aria-label={t('notify.alerts')}
            >
              <div className="notify-drawer__head">
                <strong>{t('notify.alerts')}</strong>
                <div className="notify-drawer__head-actions">
                  <span className={`notify__status${connected ? ' is-on' : ''}`}>
                    {connected ? t('notify.live') : t('lang.socketOff')}
                  </span>
                  {alerts.length > 0 && (
                    <button type="button" className="notify__clear" onClick={clearAlerts}>
                      {t('notify.clear')}
                    </button>
                  )}
                  <button
                    type="button"
                    className="notify-drawer__close"
                    aria-label={t('notify.close')}
                    onClick={close}
                  >
                    <CloseIcon />
                  </button>
                </div>
              </div>

              {visible.length === 0 ? (
                <p className="notify__empty">{t('notify.empty')}</p>
              ) : (
                <ul className="notify-drawer__list">
                  {visible.map((alert, i) => {
                    const severity = labelOf(alert.severity)
                    const tone = severityTone(severity)
                    const zone = alertZone(alert)
                    const time = alertTime(alert, timezone)
                    return (
                      <li
                        key={`${alert.receivedAt ?? i}-${i}`}
                        className={`notify-drawer__card${i === 0 ? ' is-latest' : ''}`}
                      >
                        {time ? <p className="notify-drawer__time">{time}</p> : null}
                        <div className="notify-drawer__row">
                          <div>
                            <p className="notify-drawer__title">
                              {alertTitle(alert, t('notify.movement'))}
                            </p>
                            {zone ? (
                              <p className="notify-drawer__zone">
                                <PinIcon />
                                <span>{zone}</span>
                              </p>
                            ) : null}
                          </div>
                          {severity ? (
                            <span className={`notify-drawer__badge${tone ? ` ${tone}` : ''}`}>
                              {severity}
                            </span>
                          ) : null}
                        </div>
                      </li>
                    )
                  })}
                </ul>
              )}
            </aside>
          </div>,
          document.body,
        )}
    </div>
  )
}
