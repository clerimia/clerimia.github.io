import type { ReactNode } from 'react'

/** 展示页的统一段落容器：编号、标题、说明与内容。 */
export default function Section({
  id,
  index,
  title,
  note,
  children
}: {
  id: string
  index: string
  title: string
  note: string
  children: ReactNode
}) {
  return (
    <section id={id} className='border-t border-border py-12 first:border-t-0 first:pt-0'>
      <div className='flex flex-wrap items-end justify-between gap-4'>
        <div>
          <p className='font-mono text-[11px] tracking-[0.12em] text-primary'>{index}</p>
          <h2 className='mt-2 text-section'>{title}</h2>
        </div>
        <p className='font-mono text-[10px] text-muted-foreground'>{note}</p>
      </div>
      <div className='mt-8'>{children}</div>
    </section>
  )
}
