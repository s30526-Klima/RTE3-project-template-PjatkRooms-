import { Button } from '../ui/Button'

export function ButtonDemo() {
  return (
    <div className='flex flex-col gap-4'>
      <div className='flex flex-wrap items-center gap-4'>
        <Button withArrow>Pokaż wolne sale</Button>
        <Button>Potwierdź rezerwację</Button>
        <Button disabled withArrow>
          Wyłączony
        </Button>
      </div>
      <div className='flex flex-wrap items-center gap-4'>
        <Button variant='secondary'>Wybierz inną salę</Button>
        <Button variant='secondary' size='sm'>
          Zmień termin
        </Button>
        <Button variant='secondary' disabled>
          Wyłączony
        </Button>
      </div>
      <div className='flex flex-wrap items-center gap-4'>
        <Button variant='destructive'>Anuluj rezerwację</Button>
        <Button variant='destructive' disabled>
          Wyłączony
        </Button>
      </div>
    </div>
  )
}
