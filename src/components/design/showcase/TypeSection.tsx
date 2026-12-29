import { cn } from '@/lib/utils'

import Section from './Section'

const typeRows = [
  ['display', '48 / 1.20 / 600', 'text-display', '一边创作，一边成为自己。'],
  ['page title', '36 / 1.25 / 600', 'text-page-title', '文章标题可以很长，也要保持呼吸。'],
  ['section', '24 / 1.35 / 600', 'text-section', '最近写下的'],
  ['item title', '18 / 1.45 / 600', 'text-item-title', '为什么想要写博客'],
  ['lead', '18 / 1.75 / 400', 'text-lead', '一段引言，解释这篇文章为什么值得读下去。'],
  [
    'reading',
    '16 / 1.80 / 400',
    'text-reading',
    '正文以舒适为先。中英文混排、代码与引用都在同一条阅读节奏里。'
  ],
  ['ui', '14 / 1.60 / 400', 'text-ui', '阅读文章 · 搜索站点 · 切换主题'],
  ['meta', '12 / 1.50 / 400', 'text-meta', '2026.11.08 · 设计']
] as const

export default function TypeSection() {
  return (
    <Section id='type' index='03 / TYPE' title='排版' note='Web: Satoshi / Microsoft YaHei'>
      <div>
        {typeRows.map(([name, spec, className, sample]) => (
          <div
            key={name}
            className='grid items-baseline gap-3 border-b border-border/70 py-4 last:border-b-0 md:grid-cols-[220px_minmax(0,1fr)] md:gap-6'
          >
            <div>
              <p className='font-mono text-[10px] text-foreground'>
                --font-{name.replace(' ', '-')}
              </p>
              <p className='mt-1 font-mono text-[9px] text-muted-foreground'>{spec}</p>
            </div>
            <p className={cn(className, 'text-foreground')}>{sample}</p>
          </div>
        ))}
      </div>
    </Section>
  )
}
