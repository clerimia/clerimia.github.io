import Section from './Section'

/** 一张语义令牌卡：表面色与前景色成对出现。 */
function TokenCard({
  surface,
  foreground,
  label
}: {
  surface: string
  foreground: string
  label: string
}) {
  return (
    <div className='rounded-lg border bg-card p-3'>
      <div
        className='flex h-12 items-center rounded-md border border-border/40 px-3 text-[13px] font-medium'
        style={{ background: `hsl(var(--${surface}))`, color: `hsl(var(--${foreground}))` }}
      >
        {label}
      </div>
      <div className='mt-2 flex items-center justify-between gap-3 font-mono text-[10px] text-muted-foreground'>
        <span className='truncate'>--{surface}</span>
        <span className='truncate'>/ --{foreground}</span>
      </div>
    </div>
  )
}

/** 状态色：信息、成功、警告、错误四个语义表面。 */
function StatusCard() {
  const states = [
    ['info', '信息'],
    ['success', '成功'],
    ['warning', '警告'],
    ['error', '错误']
  ] as const

  return (
    <div className='rounded-lg border bg-card p-3'>
      <div className='grid h-12 grid-cols-4 gap-1'>
        {states.map(([name, label]) => (
          <div
            key={name}
            className='flex items-center justify-center rounded-md text-[10px] font-medium'
            style={{
              background: `hsl(var(--status-${name}-surface))`,
              color: `hsl(var(--status-${name}))`
            }}
          >
            {label}
          </div>
        ))}
      </div>
      <div className='mt-2 flex items-center justify-between gap-3 font-mono text-[10px] text-muted-foreground'>
        <span>--status-*</span>
        <span>/ --status-*-surface</span>
      </div>
    </div>
  )
}

export default function SemanticSection() {
  return (
    <Section
      id='semantic'
      index='02 / SEMANTIC'
      title='语义令牌'
      note='surface / foreground 成对出现'
    >
      <div className='grid gap-3 sm:grid-cols-2 lg:grid-cols-3'>
        <TokenCard surface='background' foreground='foreground' label='背景 / 正文' />
        <TokenCard surface='card' foreground='card-foreground' label='卡片 / 内容' />
        <TokenCard surface='popover' foreground='popover-foreground' label='浮层 / 内容' />
        <TokenCard surface='primary' foreground='primary-foreground' label='主要行动' />
        <TokenCard surface='secondary' foreground='secondary-foreground' label='次要行动' />
        <TokenCard surface='muted' foreground='muted-foreground' label='弱化内容' />
        <TokenCard surface='accent' foreground='accent-foreground' label='悬停与选中' />
        <TokenCard surface='destructive' foreground='destructive-foreground' label='破坏性操作' />
        <TokenCard surface='brand' foreground='background' label='身份绿 / 信号' />
      </div>
      <div className='mt-3 grid gap-3 sm:grid-cols-2'>
        <div className='rounded-lg border bg-card p-3'>
          <div className='flex h-12 gap-2'>
            {['border', 'input', 'ring'].map((token) => (
              <span
                key={token}
                className='h-full flex-1 rounded-md border border-border/30'
                style={{ background: `hsl(var(--${token}))` }}
              />
            ))}
          </div>
          <div className='mt-2 flex items-center justify-between font-mono text-[10px] text-muted-foreground'>
            <span>--border / --input / --ring</span>
            <span>边界与焦点</span>
          </div>
        </div>
        <StatusCard />
      </div>
    </Section>
  )
}
