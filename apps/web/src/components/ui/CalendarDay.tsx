import type { ComponentProps } from 'react'

// Figma: Calendar/Day – State = Default / Hover / Today / Disabled / Outside / Selected / Focus
type CalendarDayProps = ComponentProps<'button'> & {
  // Selected, Today i Outside to dane o dniu, więc propsy.
  // Hover, Focus i Disabled to klasy stanów (disabled przez zwykły atrybut).
  selected?: boolean
  today?: boolean
  // Dzień z poprzedniego lub następnego miesiąca
  outside?: boolean
}

const base =
  'inline-flex size-12 items-center justify-center rounded-full text-label-m transition-colors ' +
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring ' +
  'disabled:cursor-not-allowed disabled:text-text-disabled disabled:hover:bg-transparent'

export function CalendarDay({
  selected = false,
  today = false,
  outside = false,
  type = 'button',
  className = '',
  ...props
}: CalendarDayProps) {
  let state = 'text-text hover:bg-surface-hover'
  if (outside) state = 'text-text-disabled hover:bg-surface-hover'
  if (today) state = `${state} border border-text-muted`
  if (selected) state = 'bg-accent-selected text-on-accent shadow-accent-selected'

  return (
    <button
      type={type}
      aria-pressed={selected}
      aria-current={today ? 'date' : undefined}
      className={`${base} ${state} ${className}`}
      {...props}
    />
  )
}
