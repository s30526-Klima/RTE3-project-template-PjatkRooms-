import type { ComponentProps } from 'react'

// Figma: Toggle – State = On / Off, Focus = True / False.
// On/Off to zaznaczenie pola (checked), Focus to klasa stanu.
type ToggleProps = Omit<ComponentProps<'input'>, 'type'> & {
  label: string
}

export function Toggle({ label, className = '', ...props }: ToggleProps) {
  return (
    <label
      className={`flex cursor-pointer items-center justify-between gap-4 text-label-m text-text has-disabled:cursor-not-allowed has-disabled:opacity-50 ${className}`}
    >
      {label}
      <span className='relative flex h-11 w-14 shrink-0 items-center justify-center'>
        <input type='checkbox' className='peer sr-only' {...props} />
        <span
          className={
            'h-8 w-13 rounded-full bg-surface-pressed transition-colors ' +
            'peer-checked:bg-accent-selected ' +
            'peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-focus-ring'
          }
        />
        <span className='absolute left-1.25 size-6.5 rounded-full bg-white shadow-toggle-knob transition-transform peer-checked:translate-x-5' />
      </span>
    </label>
  )
}
