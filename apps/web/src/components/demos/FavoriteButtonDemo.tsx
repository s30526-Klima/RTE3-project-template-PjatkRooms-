import { useState } from 'react'
import { FavoriteButton } from '../ui/FavoriteButton'

export function FavoriteButtonDemo() {
  const [favorite, setFavorite] = useState(false)

  return (
    <div className='flex flex-wrap items-center gap-4'>
      <FavoriteButton />
      <FavoriteButton active />
      <FavoriteButton active={favorite} onClick={() => setFavorite(!favorite)} />
      <FavoriteButton disabled />
      <FavoriteButton active disabled />
    </div>
  )
}
