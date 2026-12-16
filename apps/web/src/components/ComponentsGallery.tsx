import { BadgeDemo } from './demos/BadgeDemo'
import { FavoriteButtonDemo } from './demos/FavoriteButtonDemo'
import { RatingStarDemo } from './demos/RatingStarDemo'

export function ComponentsGallery() {
  return (
    <section className='flex flex-col gap-8 p-8'>
      <h2>Favorite Button</h2>
      <FavoriteButtonDemo />

      <h2>Rating Star</h2>
      <RatingStarDemo />

      <h2>Badge</h2>
      <BadgeDemo />
    </section>
  )
}
