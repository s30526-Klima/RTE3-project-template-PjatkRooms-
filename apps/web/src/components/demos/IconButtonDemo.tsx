import { IconButton } from '../ui/IconButton'

const chevronLeft = (
  <svg
    viewBox='0 0 24 24'
    className='size-5'
    fill='none'
    stroke='currentColor'
    strokeWidth={2}
    strokeLinecap='round'
    strokeLinejoin='round'
    aria-hidden='true'
  >
    <path d='m15 18-6-6 6-6' />
  </svg>
)

const chevronRight = (
  <svg
    viewBox='0 0 24 24'
    className='size-5'
    fill='none'
    stroke='currentColor'
    strokeWidth={2}
    strokeLinecap='round'
    strokeLinejoin='round'
    aria-hidden='true'
  >
    <path d='m9 18 6-6-6-6' />
  </svg>
)

const bell = (
  <svg
    viewBox='0 0 24 24'
    className='size-6'
    fill='none'
    stroke='currentColor'
    strokeWidth={2}
    strokeLinecap='round'
    strokeLinejoin='round'
    aria-hidden='true'
  >
    <path d='M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.3 21a1.94 1.94 0 0 0 3.4 0' />
  </svg>
)

const user = (
  <svg
    viewBox='0 0 24 24'
    className='size-6'
    fill='none'
    stroke='currentColor'
    strokeWidth={2}
    strokeLinecap='round'
    strokeLinejoin='round'
    aria-hidden='true'
  >
    <circle cx='12' cy='8' r='4' />
    <path d='M4 21a8 8 0 0 1 16 0' />
  </svg>
)

export function IconButtonDemo() {
  return (
    <div className='flex flex-wrap items-center gap-4'>
      <IconButton aria-label='Poprzedni miesiąc'>{chevronLeft}</IconButton>
      <IconButton aria-label='Następny miesiąc'>{chevronRight}</IconButton>
      <IconButton size='lg' aria-label='Powiadomienia'>
        {bell}
      </IconButton>
      <IconButton size='lg' aria-label='Konto'>
        {user}
      </IconButton>
      <IconButton aria-label='Poprzedni miesiąc (wyłączony)' disabled>
        {chevronLeft}
      </IconButton>
    </div>
  )
}
