import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

import Section from './Section'

const contractRows: [string, string[]][] = [
  ['三层令牌', ['Primitive · 原始色值', 'Semantic · 角色配对', 'Component · 只消费语义']],
  ['对比度目标', ['正文 4.5:1', '大号文字 3:1', '必要边界 3:1']],
  ['唯一来源', ['src/styles/tokens.css', 'DESIGN.md 记录理由', 'shadcn/ui 命名与半径']]
]

/** 使用约定：令牌分层、对比度目标与唯一来源。 */
export default function ContractSection() {
  return (
    <Section
      id='contract'
      index='06 / CONTRACT'
      title='使用约定'
      note='安静是默认，表达发生在必要之处'
    >
      <div className='grid gap-3 sm:grid-cols-3'>
        {contractRows.map(([title, lines]) => (
          <Card key={title}>
            <CardHeader>
              <CardTitle className='text-sm'>{title}</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className='flex flex-col gap-1 font-mono text-[11px] text-muted-foreground'>
                {lines.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </CardContent>
          </Card>
        ))}
      </div>
      <div className='mt-8 flex items-center justify-between border-t border-border pt-4 font-mono text-[10px] text-muted-foreground'>
        <span>clerimia · 2026</span>
        <span className='text-foreground'>一边创作，一边成为自己。</span>
      </div>
    </Section>
  )
}
