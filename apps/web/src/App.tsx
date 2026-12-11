import { useState } from 'react'
import { TokensGallery } from './components/TokensGallery'
import { Button } from './components/ui/Button'

function App() {
  const [count, setCount] = useState(0)

  return (
    <main className='flex min-h-screen flex-col items-center justify-center gap-6 p-8'>
      <div className='text-center'>
        <h1>Get started</h1>
        <p className='mt-2 text-text-muted'>
          Edit <code className='rounded bg-border px-1'>src/App.tsx</code> and save to test Hot
          Reload
        </p>
      </div>

      <Button onClick={() => setCount((c) => c + 1)}>Count is {count}</Button>
      <Button onClick={() => console.log('testing')}>Zapisz</Button>
      <Button variant='secondary'>Anuluj</Button>
      <Button variant='ghost' size='sm'>
        Więcej
      </Button>
      <Button variant='danger' disabled>
        Usuń
      </Button>
      <Button size='lg' className='w-full'>
        Kup teraz
      </Button>

      <TokensGallery />
    </main>
  )
}

export default App
