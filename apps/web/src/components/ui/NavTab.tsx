import type { ComponentProps } from 'react'

// Figma: Nav/Tab – State = Default / Hover / Active / Focus
type NavTabProps = ComponentProps<'button'> & {
  // Active to dana (bieżąca zakładka), więc prop
  active?: boolean
}

const base =
  'inline-flex h-11 items-center justify-center rounded-full px-5 text-label-s transition-colors ' +
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring ' +
  'disabled:cursor-not-allowed disabled:opacity-50'

export function NavTab({ active = false, type = 'button', className = '', ...props }: NavTabProps) {
  return (
    <button
      type={type}
      aria-current={active ? 'page' : undefined}
      className={`${base} ${active ? 'bg-surface-pressed text-text' : 'text-text-muted hover:bg-glass-fill hover:text-text'} ${className}`}
      {...props}
    />
  )
}
