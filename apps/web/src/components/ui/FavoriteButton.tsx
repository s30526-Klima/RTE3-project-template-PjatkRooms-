import type { ComponentProps } from 'react'

type FavoriteButtonProps = ComponentProps<'button'> & {
  // Wariant z Figmy: Favorite = True / False
  active?: boolean
}

// Klasy wspólne (rozmiar 44×44 z Figmy, stany hover / focus / disabled)
const base =
  'inline-flex size-11 items-center justify-center rounded-full transition-colors ' +
  'hover:bg-text/10 ' +
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ' +
  'disabled:cursor-not-allowed disabled:opacity-50'

export function FavoriteButton({
  active = false,
  type = 'button',
  className = '',
  ...props
}: FavoriteButtonProps) {
  return (
    <button
      type={type}
      aria-pressed={active}
      aria-label={active ? 'Usuń z ulubionych' : 'Dodaj do ulubionych'}
      className={`${base} ${active ? 'text-danger' : 'text-text-muted'} ${className}`}
      {...props}
    >
      <svg
        viewBox='0 0 24 24'
        className='size-6'
        fill={active ? 'currentColor' : 'none'}
        stroke='currentColor'
        strokeWidth={2}
        strokeLinecap='round'
        strokeLinejoin='round'
        aria-hidden='true'
      >
        <path d='M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z' />
      </svg>
    </button>
  )
}
