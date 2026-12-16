import { useState } from 'react'
import { RatingStar } from '../ui/RatingStar'

export function RatingStarDemo() {
  const [filled, setFilled] = useState(false)

  return (
    <div className='flex flex-wrap items-center gap-4'>
      <RatingStar aria-label='Pusta gwiazdka' />
      <RatingStar filled aria-label='Wypełniona gwiazdka' />
      <RatingStar
        filled={filled}
        onClick={() => setFilled(!filled)}
        aria-label='Kliknij, żeby przełączyć'
      />
      <RatingStar disabled aria-label='Pusta, wyłączona' />
      <RatingStar filled disabled aria-label='Wypełniona, wyłączona' />
    </div>
  )
}
