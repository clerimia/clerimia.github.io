import Section from './Section'

const neutralSteps = [
  '50',
  '100',
  '200',
  '300',
  '400',
  '450',
  '500',
  '550',
  '600',
  '650',
  '700',
  '750',
  '800',
  '850',
  '900',
  '950'
]
const greenSteps = [
  '50',
  '100',
  '200',
  '300',
  '400',
  '500',
  '600',
  '650',
  '700',
  '800',
  '850',
  '900',
  '950'
]
const wineSteps = ['50', '100', '200', '300', '400', '500', '600', '700', '800', '900', '950']

const statusRamps = [
  ['Info / Blue', ['50', '200', '600', '850']],
  ['Warning / Amber', ['50', '200', '600', '850']],
  ['Error / Red', ['50', '200', '600', '950']]
] as const

const chartTokens = [
  '--primitive-violet-200',
  '--primitive-violet-600',
  '--primitive-rose-200',
  '--primitive-rose-600'
] as const

/** 一行色阶：标题、说明与一组步进色块。 */
function Ramp({
  title,
  note,
  prefix,
  steps
}: {
  title: string
  note: string
  prefix: string
  steps: readonly string[]
}) {
  return (
    <div className='grid gap-4 border-b border-border/70 py-5 last:border-b-0 md:grid-cols-[150px_minmax(0,1fr)] md:gap-6'>
      <div>
        <p className='text-sm font-semibold'>{title}</p>
        <p className='mt-1 text-xs leading-relaxed text-muted-foreground'>{note}</p>
      </div>
      <div className='grid grid-cols-4 gap-1.5 sm:grid-cols-8'>
        {steps.map((step) => (
          <div key={step} className='min-w-0'>
            <div
              className='h-11 rounded-sm border border-border/30'
              style={{ background: `hsl(var(${prefix}-${step}))` }}
            />
            <p className='mt-1 truncate font-mono text-[9px] text-muted-foreground'>{step}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function PrimitivesSection() {
  return (
    <Section
      id='primitives'
      index='01 / PRIMITIVES'
      title='原语色板'
      note='原始色值 · 组件不直接使用'
    >
      <div>
        <Ramp
          title='Canvas neutral'
          note='画布、文字、表面与边界'
          prefix='--primitive-neutral'
          steps={neutralSteps}
        />
        <Ramp
          title='Identity green'
          note='跨主题的共同身份'
          prefix='--primitive-green'
          steps={greenSteps}
        />
        <Ramp
          title='Night wine'
          note='夜间行动与情绪'
          prefix='--primitive-wine'
          steps={wineSteps}
        />
      </div>
      <div className='mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4'>
        {statusRamps.map(([name, steps]) => (
          <div key={name} className='rounded-lg border bg-card p-3'>
            <p className='font-mono text-[10px] text-muted-foreground'>{name}</p>
            <div className='mt-2 flex gap-1'>
              {steps.map((step) => (
                <span
                  key={step}
                  className='h-6 flex-1 rounded-sm border border-border/30'
                  style={{
                    background: `hsl(var(--primitive-${name.split(' / ')[1].toLowerCase()}-${step}))`
                  }}
                />
              ))}
            </div>
          </div>
        ))}
        <div className='rounded-lg border bg-card p-3'>
          <p className='font-mono text-[10px] text-muted-foreground'>Chart / Violet + Rose</p>
          <div className='mt-2 flex gap-1'>
            {chartTokens.map((token) => (
              <span
                key={token}
                className='h-6 flex-1 rounded-sm border border-border/30'
                style={{ background: `hsl(var(${token}))` }}
              />
            ))}
          </div>
        </div>
      </div>
    </Section>
  )
}
