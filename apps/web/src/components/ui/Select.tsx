import type { ComponentProps } from 'react'
import { useId } from 'react'

// Figma: Select/Building, Select/Floor, Select/Room – jeden komponent, różnią się etykietą i opcjami.
// State = Closed / Hover / Open / Focus to klasy stanów; „Open” to lista opcji przeglądarki.
type Option = {
  value: string
  label: string
}

type SelectProps = ComponentProps<'select'> & {
  label: string
  options: Option[]
}

export function Select({ label, options, className = '', ...props }: SelectProps) {
  const id = useId()

  return (
    <div
      className={
        'relative flex h-16 flex-col justify-center gap-1 rounded-2xl border border-border-subtle bg-surface-inset pr-12 pl-5 transition-colors ' +
        'hover:border-border-glass hover:bg-surface-hover ' +
        'focus-within:border-focus-ring has-disabled:opacity-50 has-disabled:hover:bg-surface-inset ' +
        className
      }
    >
      <label htmlFor={id} className='text-caption text-text-muted'>
        {label}
      </label>
      <select
        id={id}
        className='w-full cursor-pointer appearance-none bg-transparent text-label-m text-text outline-none disabled:cursor-not-allowed'
        {...props}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <svg
        viewBox='0 0 24 24'
        className='pointer-events-none absolute right-4 size-5 text-text'
        fill='none'
        stroke='currentColor'
        strokeWidth={2}
        strokeLinecap='round'
        strokeLinejoin='round'
        aria-hidden='true'
      >
        <path d='m6 9 6 6 6-6' />
      </svg>
    </div>
  )
}
