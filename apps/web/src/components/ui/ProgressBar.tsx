type ProgressBarProps = {
  value: number
  className?: string
  fillClassName?: string
  label?: string
}

export function ProgressBar({
  value,
  className = 'progress-bar',
  fillClassName = 'progress-fill',
  label,
}: ProgressBarProps) {
  const pct = Math.max(0, Math.min(100, value))
  return (
    <div
      className={className}
      role="progressbar"
      aria-valuenow={pct}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={label}
    >
      <div className={fillClassName} style={{ width: `${pct}%` }} />
    </div>
  )
}
