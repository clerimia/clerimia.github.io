import { ArrowRight, Plus, Trash2 } from 'lucide-react'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink
} from '@/components/ui/pagination'

/** 按钮、分页与徽章：站点的三类基础操作。 */
export default function ControlsShowcase() {
  return (
    <>
      <div>
        <p className='mb-3 font-mono text-[10px] text-muted-foreground'>Buttons</p>
        <div className='flex flex-wrap items-center gap-2.5'>
          <Button>
            <Plus data-icon='inline-start' /> 主要行动
          </Button>
          <Button variant='secondary'>次要行动</Button>
          <Button variant='outline'>描边</Button>
          <Button variant='ghost'>幽灵</Button>
          <Button variant='destructive'>
            <Trash2 data-icon='inline-start' /> 删除
          </Button>
          <Button asChild variant='link'>
            <a href='#components'>
              文字链接 <ArrowRight data-icon='inline-end' />
            </a>
          </Button>
        </div>
        <div className='mt-3 flex flex-wrap items-end gap-2.5'>
          <Button size='sm'>Small · 32</Button>
          <Button>Default · 36</Button>
          <Button size='lg'>Large · 40</Button>
          <Button size='icon' aria-label='更多'>
            <Plus />
          </Button>
        </div>
      </div>

      <div>
        <p className='mb-3 font-mono text-[10px] text-muted-foreground'>Pagination</p>
        <Pagination className='justify-start'>
          <PaginationContent>
            <PaginationItem>
              <PaginationLink href='#components' size='default'>
                上一页
              </PaginationLink>
            </PaginationItem>
            <PaginationItem>
              <PaginationLink href='#components'>1</PaginationLink>
            </PaginationItem>
            <PaginationItem>
              <PaginationLink href='#components' isActive>
                2
              </PaginationLink>
            </PaginationItem>
            <PaginationItem>
              <PaginationLink href='#components'>3</PaginationLink>
            </PaginationItem>
            <PaginationItem>
              <PaginationEllipsis />
            </PaginationItem>
            <PaginationItem>
              <PaginationLink href='#components' size='default'>
                下一页
              </PaginationLink>
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      </div>

      <div>
        <p className='mb-3 font-mono text-[10px] text-muted-foreground'>Badges</p>
        <div className='flex flex-wrap items-center gap-2'>
          <Badge>默认</Badge>
          <Badge variant='secondary'>次要</Badge>
          <Badge variant='outline'>描边</Badge>
          <Badge variant='info'>信息</Badge>
          <Badge variant='success'>成功</Badge>
          <Badge variant='warning'>警告</Badge>
          <Badge variant='error'>错误</Badge>
        </div>
      </div>
    </>
  )
}
