const colors = [
  { name: 'primary', className: 'bg-primary' },
  { name: 'primary-hover', className: 'bg-primary-hover' },
  { name: 'on-primary', className: 'bg-on-primary' },
  { name: 'background', className: 'bg-background' },
  { name: 'surface', className: 'bg-surface' },
  { name: 'text', className: 'bg-text' },
  { name: 'text-muted', className: 'bg-text-muted' },
  { name: 'border', className: 'bg-border' },
  { name: 'danger', className: 'bg-danger' },
]

const fonts = [
  { name: 'sans (Poppins)', className: 'font-sans' },
  { name: 'heading (Jaro)', className: 'font-heading' },
]

const texts = [
  { name: 'display-l', className: 'font-heading text-display-l' },
  { name: 'display-m', className: 'font-heading text-display-m' },
  { name: 'h1', className: 'font-heading text-h1' },
  { name: 'h2', className: 'font-heading text-h2' },
  { name: 'h3', className: 'font-heading text-h3' },
  { name: 'body-l', className: 'text-body-l' },
  { name: 'body-m', className: 'text-body-m' },
  { name: 'body-s', className: 'text-body-s' },
  { name: 'label-m', className: 'text-label-m' },
  { name: 'label-s', className: 'text-label-s' },
  { name: 'button-l', className: 'font-heading text-button-l' },
  { name: 'caption', className: 'text-caption' },
]

export function TokensGallery() {
  return (
    <section className='flex w-full flex-col gap-8 p-8'>
      <h2>Kolory</h2>
      <div className='flex flex-wrap gap-4'>
        {colors.map((color) => (
          <div key={color.name} className='flex flex-col gap-1'>
            <div className={`size-16 rounded-lg border border-border ${color.className}`} />
            <span className='text-caption text-text-muted'>{color.name}</span>
          </div>
        ))}
      </div>

      <h2>Fonty</h2>
      <div className='flex flex-col gap-2'>
        {fonts.map((font) => (
          <p key={font.name} className={`text-body-l ${font.className}`}>
            {font.name}: Zarezerwuj salę
          </p>
        ))}
      </div>

      <h2>Style tekstu</h2>
      <div className='flex flex-col gap-2'>
        {texts.map((text) => (
          <p key={text.name} className={text.className}>
            {text.name}: Zarezerwuj salę
          </p>
        ))}
      </div>

      <h2>Promienie, cienie, szerokość</h2>
      <div className='flex flex-col gap-1'>
        <div className='size-24 rounded-card bg-surface shadow-card' />
        <span className='text-caption text-text-muted'>radius-card + shadow-card</span>
      </div>
      <div className='mx-auto w-full max-w-app rounded-card border border-dashed border-border p-4 text-caption text-text-muted'>
        container-app (max 80rem / 1280px)
      </div>
    </section>
  )
}
