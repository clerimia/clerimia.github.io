import { cn } from '@/lib/utils'

import Section from './Section'

const radiusRows = [
  ['sm', '4.8', 'rounded-sm'],
  ['md', '6.4', 'rounded-md'],
  ['lg', '8', 'rounded-lg'],
  ['xl', '11.2', 'rounded-xl'],
  ['2xl', '14.4', 'rounded-2xl'],
  ['3xl', '17.6', 'rounded-3xl'],
  ['4xl', '20.8', 'rounded-4xl']
] as const

const spaceRows = ['1', '2', '3', '4', '5', '6', '8', '12', '18'] as const

const controlRows = [
  ['sm', '32', 'h-(--control-height-sm)'],
  ['default', '36', 'h-(--control-height)'],
  ['lg', '40', 'h-(--control-height-lg)'],
  ['touch', '44', 'h-11']
] as const

export default function ScaleSection() {
  return (
    <Section id='scale' index='04 / SCALE' title='圆角与间距' note='4px 基线 · radius 8px 为基准'>
      <div className='grid grid-cols-4 gap-3 sm:grid-cols-8'>
        {radiusRows.map(([name, value, className]) => (
          <div key={name} className='flex flex-col items-center gap-2'>
            <div className={cn('size-14 border bg-muted', className)} />
            <p className='font-mono text-[9px] text-foreground'>{name}</p>
            <p className='font-mono text-[8px] text-muted-foreground'>{value}</p>
          </div>
        ))}
      </div>
      <div className='mt-8 flex items-end gap-3 overflow-x-auto pb-2'>
        {spaceRows.map((step) => (
          <div key={step} className='flex shrink-0 flex-col gap-1.5'>
            <div
              className='h-2 rounded-full bg-primary'
              style={{ width: `var(--space-${step})` }}
            />
            <p className='font-mono text-[8px] text-foreground'>space-{step}</p>
          </div>
        ))}
      </div>
      <div className='mt-8 grid grid-cols-4 gap-3'>
        {controlRows.map(([name, value, className]) => (
          <div key={name} className='flex flex-col gap-2'>
            <div className={cn('rounded-md border bg-muted', className)} />
            <p className='font-mono text-[8px] text-foreground'>control-{name}</p>
            <p className='font-mono text-[8px] text-muted-foreground'>{value}</p>
          </div>
        ))}
      </div>
    </Section>
  )
}
