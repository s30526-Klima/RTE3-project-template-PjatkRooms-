import type { ComponentProps } from 'react'

type RatingStarProps = ComponentProps<'button'> & {
  // Stan z Figmy „wypełniona” / „pusta” – to dane (ocena), więc prop
  filled?: boolean
}

// Klasy wspólne: hover / focus / disabled to klasy stanów
const base =
  'inline-flex size-8 items-center justify-center rounded-full transition-colors ' +
  'hover:text-rating ' +
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ' +
  'disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:text-text-muted'

export function RatingStar({
  filled = false,
  type = 'button',
  className = '',
  ...props
}: RatingStarProps) {
  return (
    <button
      type={type}
      aria-pressed={filled}
      className={`${base} ${filled ? 'text-rating' : 'text-text-muted'} ${className}`}
      {...props}
    >
      <svg
        viewBox='0 0 24 24'
        className='size-6'
        fill={filled ? 'currentColor' : 'none'}
        stroke='currentColor'
        strokeWidth={2}
        strokeLinejoin='round'
        aria-hidden='true'
      >
        <path d='M12 2.5l2.94 5.96 6.56.95-4.75 4.63 1.12 6.54L12 17.5l-5.87 3.08 1.12-6.54L2.5 9.41l6.56-.95L12 2.5Z' />
      </svg>
    </button>
  )
}
