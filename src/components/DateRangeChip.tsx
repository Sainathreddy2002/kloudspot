import { useRef, useState } from 'react'
import { useClickOutside } from '../hooks/useClickOutside'
import { CalendarIcon, ChevronDownIcon } from './icons'
import type { DatePeriod } from '../utils/time'
import { DATE_PERIOD_OPTIONS } from '../utils/time'

type DateRangeChipProps = {
  value: DatePeriod
  onChange: (period: DatePeriod) => void
}

export function DateRangeChip({ value, onChange }: DateRangeChipProps) {
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const selected = DATE_PERIOD_OPTIONS.find((o) => o.id === value) ?? DATE_PERIOD_OPTIONS[0]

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
        <span>{selected.label}</span>
        <ChevronDownIcon className="date-chip__chevron" />
      </button>

      {open && (
        <ul className="date-chip__menu" role="listbox" aria-label="Date range">
          {DATE_PERIOD_OPTIONS.map((option) => (
            <li key={option.id}>
              <button
                type="button"
                role="option"
                aria-selected={option.id === value}
                className={option.id === value ? 'is-active' : undefined}
                onClick={() => {
                  onChange(option.id)
                  setOpen(false)
                }}
              >
                {option.label}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
