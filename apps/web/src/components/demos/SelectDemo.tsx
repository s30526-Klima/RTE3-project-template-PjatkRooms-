import { Select } from '../ui/Select'

const buildings = [
  { value: 'A', label: 'A · Koszykowa 86' },
  { value: 'B', label: 'B · Koszykowa 86' },
]

const floors = [
  { value: '0', label: 'Parter (0)' },
  { value: '1', label: '1. piętro' },
  { value: '2', label: '2. piętro' },
]

const rooms = [
  { value: 'any', label: 'Dowolna sala' },
  { value: 'A259', label: 'A259' },
  { value: 'A265', label: 'A265' },
]

export function SelectDemo() {
  return (
    <div className='grid max-w-md gap-4'>
      <Select label='Budynek' options={buildings} />
      <Select label='Piętro' options={floors} defaultValue='2' />
      <Select label='Sala' options={rooms} />
      <Select label='Sala (wyłączony)' options={rooms} disabled />
    </div>
  )
}
