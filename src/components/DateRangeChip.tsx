import { useRef, useState } from 'react'
import { useClickOutside } from '../hooks/useClickOutside'
import { useT } from '../i18n/useT'
import type { DatePeriod } from '../utils/time'
import { CalendarIcon, ChevronDownIcon } from './icons'

const PERIODS: DatePeriod[] = ['today', 'yesterday', 'last7']

type DateRangeChipProps = {
  value: DatePeriod
  onChange: (period: DatePeriod) => void
}

export function DateRangeChip({ value, onChange }: DateRangeChipProps) {
  const t = useT()
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)

  const labelFor = (id: DatePeriod) => {
    if (id === 'yesterday') return t('period.yesterday')
    if (id === 'last7') return t('period.last7')
    return t('period.today')
  }

  useClickOutside(rootRef, open, () => setOpen(false))

  return (
    <div className={`date-chip-wrap${open ? ' is-open' : ''}`} ref={rootRef}>
      <button
        type="button"
        className="date-chip"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        <CalendarIcon />
        <span>{labelFor(value)}</span>
        <ChevronDownIcon className="date-chip__chevron" />
      </button>

      {open && (
        <ul className="date-chip__menu" role="listbox" aria-label={t('period.dateRange')}>
          {PERIODS.map((id) => (
            <li key={id}>
              <button
                type="button"
                role="option"
                aria-selected={id === value}
                className={id === value ? 'is-active' : undefined}
                onClick={() => {
                  onChange(id)
                  setOpen(false)
                }}
              >
                {labelFor(id)}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
