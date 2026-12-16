import type { ReactNode } from 'react'

// Wariant z Figmy: Status = Dostępna / W trakcie / Zajęta / Nadchodząca / Zakończona / Anulowana
type Status = 'available' | 'in-progress' | 'busy' | 'upcoming' | 'finished' | 'cancelled'

type BadgeProps = {
  status: Status
  children?: ReactNode
}

const statuses: Record<Status, { label: string; color: string; icon: ReactNode }> = {
  available: {
    label: 'Dostępna',
    color: 'text-success',
    icon: (
      <>
        <circle cx='12' cy='12' r='10' />
        <path d='m9 12 2 2 4-4' />
      </>
    ),
  },
  'in-progress': {
    label: 'W trakcie',
    color: 'text-primary',
    icon: (
      <>
        <circle cx='12' cy='12' r='10' />
        <path d='M12 6v6l4 2' />
      </>
    ),
  },
  busy: {
    label: 'Zajęta',
    color: 'text-danger',
    icon: (
      <>
        <rect width='18' height='11' x='3' y='11' rx='2' />
        <path d='M7 11V7a5 5 0 0 1 10 0v4' />
      </>
    ),
  },
  upcoming: {
    label: 'Nadchodząca',
    color: 'text-primary',
    icon: (
      <>
        <rect width='18' height='18' x='3' y='4' rx='2' />
        <path d='M16 2v4M8 2v4M3 10h18' />
      </>
    ),
  },
  finished: {
    label: 'Zakończona',
    color: 'text-text-muted',
    icon: <path d='M20 6 9 17l-5-5' />,
  },
  cancelled: {
    label: 'Anulowana',
    color: 'text-text-muted',
    icon: <path d='M18 6 6 18M6 6l12 12' />,
  },
}

export function Badge({ status, children }: BadgeProps) {
  const { label, color, icon } = statuses[status]

  return (
    <span className='inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-3 py-1 text-caption text-text'>
      <svg
        viewBox='0 0 24 24'
        className={`size-3.5 ${color}`}
        fill='none'
        stroke='currentColor'
        strokeWidth={2}
        strokeLinecap='round'
        strokeLinejoin='round'
        aria-hidden='true'
      >
        {icon}
      </svg>
      {children ?? label}
    </span>
  )
}
