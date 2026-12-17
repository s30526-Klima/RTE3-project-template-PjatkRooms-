import { useState } from 'react'
import { TimeSlot } from '../ui/TimeSlot'

const hours = ['08:00', '09:00', '10:00', '11:00', '12:00', '13:00']
const busyHours = ['12:00']

export function TimeSlotDemo() {
  const [selected, setSelected] = useState('09:00')

  return (
    <div className='flex flex-col gap-4'>
      <div className='flex flex-wrap items-center gap-3'>
        {hours.map((hour) => (
          <TimeSlot
            key={hour}
            selected={hour === selected}
            busy={busyHours.includes(hour)}
            onClick={() => setSelected(hour)}
          >
            {hour}
          </TimeSlot>
        ))}
      </div>
      <div className='flex flex-wrap items-center gap-3'>
        <TimeSlot>Default</TimeSlot>
        <TimeSlot selected>Selected</TimeSlot>
        <TimeSlot busy>16:00</TimeSlot>
        <TimeSlot disabled>Wyłączony</TimeSlot>
      </div>
    </div>
  )
}
