import { Toggle } from '../ui/Toggle'

export function ToggleDemo() {
  return (
    <div className='flex max-w-md flex-col gap-2'>
      <Toggle label='Dostęp windą' defaultChecked />
      <Toggle label='Sala bez progów' />
      <Toggle label='Wyłączony (włączony)' defaultChecked disabled />
      <Toggle label='Wyłączony (wyłączony)' disabled />
    </div>
  )
}
