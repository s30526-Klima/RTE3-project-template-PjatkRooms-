import { NavTab } from '../ui/NavTab'

export function NavTabDemo() {
  return (
    <div className='flex flex-wrap items-center gap-1'>
      <NavTab active>Wyszukaj salę</NavTab>
      <NavTab>Mapa kampusu</NavTab>
      <NavTab>Moje rezerwacje</NavTab>
      <NavTab disabled>Wyłączona</NavTab>
    </div>
  )
}
