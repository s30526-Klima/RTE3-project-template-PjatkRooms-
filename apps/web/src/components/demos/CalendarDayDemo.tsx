import { CalendarDay } from '../ui/CalendarDay'

export function CalendarDayDemo() {
  return (
    <div className='flex flex-wrap items-center gap-2'>
      <CalendarDay outside aria-label='31 października'>
        31
      </CalendarDay>
      <CalendarDay>11</CalendarDay>
      <CalendarDay today>12</CalendarDay>
      <CalendarDay selected>13</CalendarDay>
      <CalendarDay>14</CalendarDay>
      <CalendarDay disabled>15</CalendarDay>
    </div>
  )
}
