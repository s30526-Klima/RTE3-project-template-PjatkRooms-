import type { ComponentProps } from 'react'

// Figma: Calendar/Time Slot – State = Default / Hover / Selected / Busy / Focus
type TimeSlotProps = ComponentProps<'button'> & {
  // Selected to dana (wybrana godzina), więc prop
  selected?: boolean
  // Busy to dana (sala zajęta) – slot jest wtedy wyłączony i ma dopisek „zajęte”
  busy?: boolean
}

const base =
  'inline-flex h-12 min-w-29 items-center justify-center gap-2 rounded-xl border text-label-m transition-colors ' +
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring ' +
  'disabled:cursor-not-allowed'

const states = {
  default:
    'border-border-subtle bg-surface-inset text-text hover:border-border-glass hover:bg-surface-hover disabled:opacity-50',
  selected: 'border-accent-selected bg-accent-selected text-on-accent shadow-accent-selected',
  busy: 'border-border-glass bg-transparent text-text-muted',
}

export function TimeSlot({
  selected = false,
  busy = false,
  type = 'button',
  className = '',
  children,
  disabled,
  ...props
}: TimeSlotProps) {
  const state = busy ? 'busy' : selected ? 'selected' : 'default'

  return (
    <button
      type={type}
      aria-pressed={selected}
      disabled={busy || disabled}
      className={`${base} ${states[state]} ${className}`}
      {...props}
    >
      {selected && (
        <svg
          viewBox='0 0 24 24'
          className='size-4'
          fill='none'
          stroke='currentColor'
          strokeWidth={2}
          strokeLinecap='round'
          strokeLinejoin='round'
          aria-hidden='true'
        >
          <path d='M20 6 9 17l-5-5' />
        </svg>
      )}
      {busy && (
        <svg
          viewBox='0 0 24 24'
          className='size-3.5'
          fill='none'
          stroke='currentColor'
          strokeWidth={2}
          strokeLinecap='round'
          strokeLinejoin='round'
          aria-hidden='true'
        >
          <rect width='18' height='11' x='3' y='11' rx='2' />
          <path d='M7 11V7a5 5 0 0 1 10 0v4' />
        </svg>
      )}
      {children}
      {busy && <span className='text-caption'>zajęte</span>}
    </button>
  )
}
