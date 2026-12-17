import type { ComponentProps, ReactNode } from 'react'

// Warianty z Figmy: Button/Primary, Button/Secondary, Button/Destructive
type Variant = 'primary' | 'secondary' | 'destructive'
// Figma ma jeden rozmiar (60 px). sm (44 px) to mniejszy przycisk w kartach, np. „Zmień termin”
type Size = 'sm' | 'md'

type ButtonProps = ComponentProps<'button'> & {
  variant?: Variant
  size?: Size
  // Boolean z Figmy: Show arrow (Button/Primary)
  withArrow?: boolean
  // Instance swap z Figmy: ikona przed etykietą (Show icon w Button/Secondary)
  icon?: ReactNode
}

// Klasy wspólne. Stany z Figmy (Hover / Pressed / Disabled / Focus) to klasy stanów
const base =
  'inline-flex items-center justify-center gap-3 rounded-full font-heading text-button-l transition-colors ' +
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring ' +
  'disabled:cursor-not-allowed disabled:border disabled:border-border-subtle disabled:bg-surface-inset ' +
  'disabled:text-text-disabled disabled:shadow-none'

const variants: Record<Variant, string> = {
  primary:
    'border border-border-glass bg-primary text-on-primary shadow-button-primary hover:bg-primary-hover active:bg-primary-hover',
  secondary:
    'border border-border-glass bg-glass-fill text-text backdrop-blur-md hover:bg-surface-hover active:bg-surface-pressed',
  destructive:
    'border border-danger bg-glass-fill text-danger backdrop-blur-md hover:bg-surface-hover active:bg-surface-pressed',
}

const sizes: Record<Size, string> = {
  sm: 'h-11 px-5',
  md: 'h-15 px-6',
}

export function Button({
  variant = 'primary',
  size = 'md',
  withArrow = false,
  icon,
  type = 'button',
  className = '',
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {icon}
      {children}
      {withArrow && (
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
          <path d='M5 12h14M13 6l6 6-6 6' />
        </svg>
      )}
    </button>
  )
}
