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
  { name: 'success', className: 'bg-success' },
  { name: 'info', className: 'bg-info' },
  { name: 'surface-inset', className: 'bg-surface-inset' },
  { name: 'surface-hover', className: 'bg-surface-hover' },
  { name: 'surface-pressed', className: 'bg-surface-pressed' },
  { name: 'border-subtle', className: 'bg-border-subtle' },
  { name: 'glass-fill', className: 'bg-glass-fill' },
  { name: 'border-glass', className: 'bg-border-glass' },
  { name: 'accent-selected', className: 'bg-accent-selected' },
  { name: 'on-accent', className: 'bg-on-accent' },
  { name: 'text-disabled', className: 'bg-text-disabled' },
  { name: 'focus-ring', className: 'bg-focus-ring' },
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

const shadows = [
  { name: 'shadow-button-primary', className: 'shadow-button-primary' },
  { name: 'shadow-accent-selected', className: 'shadow-accent-selected' },
  { name: 'shadow-toggle-knob', className: 'shadow-toggle-knob' },
  { name: 'shadow-menu', className: 'shadow-menu' },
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
      <div className='flex flex-wrap gap-6'>
        {shadows.map((shadow) => (
          <div key={shadow.name} className='flex flex-col gap-1'>
            <div className={`size-24 rounded-card bg-surface ${shadow.className}`} />
            <span className='text-caption text-text-muted'>{shadow.name}</span>
          </div>
        ))}
      </div>
      <div className='mx-auto w-full max-w-app rounded-card border border-dashed border-border p-4 text-caption text-text-muted'>
        container-app (max 80rem / 1280px)
      </div>
    </section>
  )
}
