import { Badge } from '@/components/ui/badge'

import ComponentsSection from './showcase/ComponentsSection'
import ContractSection from './showcase/ContractSection'
import PrimitivesSection from './showcase/PrimitivesSection'
import ScaleSection from './showcase/ScaleSection'
import SemanticSection from './showcase/SemanticSection'
import TypeSection from './showcase/TypeSection'

export default function DesignSystemShowcase() {
  return (
    <div className='mx-auto w-full max-w-[1120px] pb-20'>
      <header className='py-8'>
        <p className='flex items-center gap-2 font-mono text-[11px] tracking-[0.14em] text-muted-foreground'>
          <span className='size-2 rounded-full bg-primary' aria-hidden='true' />
          CLERIMIA · DESIGN SYSTEM
        </p>
        <h1 className='mt-5 text-balance text-display'>安静，但有自己的声音。</h1>
        <p className='mt-5 max-w-[760px] text-pretty text-lead text-muted-foreground'>
          以 shadcn/ui
          的语义令牌为骨架，用中性画布、身份绿与夜间酒红表达两套主题。这里是原语、语义变量、排版、尺度与组件的唯一来源。
        </p>
        <div className='mt-6 flex flex-wrap items-center gap-2'>
          <Badge variant='outline'>v0.1 · foundation</Badge>
          <Badge variant='outline'>shadcn/ui contract</Badge>
          <Badge variant='outline'>Light / Dark</Badge>
        </div>
      </header>

      <PrimitivesSection />
      <SemanticSection />
      <TypeSection />
      <ScaleSection />
      <ComponentsSection />
      <ContractSection />
    </div>
  )
}
