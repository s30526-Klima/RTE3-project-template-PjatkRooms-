import { BadgeDemo } from './demos/BadgeDemo'
import { ButtonDemo } from './demos/ButtonDemo'
import { CalendarDayDemo } from './demos/CalendarDayDemo'
import { ChipFeatureDemo } from './demos/ChipFeatureDemo'
import { FavoriteButtonDemo } from './demos/FavoriteButtonDemo'
import { IconButtonDemo } from './demos/IconButtonDemo'
import { NavTabDemo } from './demos/NavTabDemo'
import { RatingStarDemo } from './demos/RatingStarDemo'
import { SelectDemo } from './demos/SelectDemo'
import { TimeSlotDemo } from './demos/TimeSlotDemo'
import { ToggleDemo } from './demos/ToggleDemo'

export function ComponentsGallery() {
  return (
    <section className='flex flex-col gap-8 p-8'>
      <h2>Button</h2>
      <ButtonDemo />

      <h2>Icon Button</h2>
      <IconButtonDemo />

      <h2>Favorite Button</h2>
      <FavoriteButtonDemo />

      <h2>Rating Star</h2>
      <RatingStarDemo />

      <h2>Badge</h2>
      <BadgeDemo />

      <h2>Chip Feature</h2>
      <ChipFeatureDemo />

      <h2>Time Slot</h2>
      <TimeSlotDemo />

      <h2>Calendar Day</h2>
      <CalendarDayDemo />

      <h2>Select</h2>
      <SelectDemo />

      <h2>Toggle</h2>
      <ToggleDemo />

      <h2>Nav Tab</h2>
      <NavTabDemo />
    </section>
  )
}
