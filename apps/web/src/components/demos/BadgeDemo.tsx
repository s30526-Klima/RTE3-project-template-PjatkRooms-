import { Badge } from '../ui/Badge'

export function BadgeDemo() {
  return (
    <div className='flex flex-wrap items-center gap-4'>
      <Badge status='available' />
      <Badge status='in-progress' />
      <Badge status='busy' />
      <Badge status='upcoming' />
      <Badge status='finished' />
      <Badge status='cancelled' />
    </div>
  )
}
