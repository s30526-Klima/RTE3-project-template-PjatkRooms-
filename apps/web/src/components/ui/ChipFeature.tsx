import type { ReactNode } from 'react'

// Figma: Chip/Feature – etykieta wyposażenia sali (np. „✓ Projektor”). Nie jest klikalna.
type ChipFeatureProps = {
  // Text z Figmy: Label
  children: ReactNode
  // Ikona przed etykietą, domyślnie „✓” jak w Figmie
  icon?: ReactNode
}

const check = (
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
)

export function ChipFeature({ children, icon = check }: ChipFeatureProps) {
  return (
    <span className='inline-flex items-center gap-2 rounded-full border border-border-subtle bg-surface-inset py-2 pr-4 pl-3 text-label-s text-text'>
      {icon}
      {children}
    </span>
  )
}
