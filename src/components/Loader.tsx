import { SpinnerIcon } from './icons'

type LoaderProps = {
  label?: string
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

export function Loader({ label, size = 'md', className }: LoaderProps) {
  return (
    <div
      className={`loader loader--${size}${className ? ` ${className}` : ''}`}
      role="status"
      aria-label={label ?? 'Loading'}
    >
      <SpinnerIcon />
      {label ? <span className="loader__label">{label}</span> : null}
    </div>
  )
}
