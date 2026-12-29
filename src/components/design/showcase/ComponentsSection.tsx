import ContentShowcase from './ContentShowcase'
import ControlsShowcase from './ControlsShowcase'
import Section from './Section'

/** 基础组件区：操作类与内容类组件同属一节，保持原有的纵向节奏。 */
export default function ComponentsSection() {
  return (
    <Section
      id='components'
      index='05 / COMPONENTS'
      title='基础组件'
      note='shadcn/ui 变体 · 全部使用语义令牌'
    >
      <div className='flex flex-col gap-8'>
        <ControlsShowcase />
        <ContentShowcase />
      </div>
    </Section>
  )
}
