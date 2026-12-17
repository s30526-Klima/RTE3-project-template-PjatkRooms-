import { ChipFeature } from '../ui/ChipFeature'

export function ChipFeatureDemo() {
  return (
    <div className='flex flex-wrap items-center gap-2'>
      <ChipFeature>10 komputerów</ChipFeature>
      <ChipFeature>Projektor</ChipFeature>
      <ChipFeature>Microsoft Teams</ChipFeature>
      <ChipFeature>Dostęp windą</ChipFeature>
    </div>
  )
}
