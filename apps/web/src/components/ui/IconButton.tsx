import type { ComponentProps } from 'react'

// Figma: Button/Icon Glass (44 px) i Button/Icon Glass 3D (48 px)
type Size = 'md' | 'lg'

type IconButtonProps = ComponentProps<'button'> & {
  // Przycisk ma tylko ikonę, więc etykieta dla czytnika ekranu jest wymagana
  'aria-label': string
  size?: Size
}

// Stany z Figmy (Hover / Pressed / Focus) to klasy stanów
const base =
  'inline-flex shrink-0 items-center justify-center rounded-full bg-glass-fill text-text backdrop-blur-sm transition-colors ' +
  'hover:bg-surface-hover active:bg-surface-pressed ' +
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring ' +
  'disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-glass-fill'

const sizes: Record<Size, string> = {
  md: 'size-11',
  lg: 'size-12',
}

export function IconButton({
  size = 'md',
  type = 'button',
  className = '',
  ...props
}: IconButtonProps) {
  return <button type={type} className={`${base} ${sizes[size]} ${className}`} {...props} />
}
