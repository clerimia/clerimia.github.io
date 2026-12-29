import { ArrowRight, ArrowUpRight, CircleAlert, Info, Mail } from 'lucide-react'

import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle
} from '@/components/ui/card'
import { Field, FieldGroup, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { InputGroup, InputGroupButton, InputGroupInput } from '@/components/ui/input-group'
import { Separator } from '@/components/ui/separator'
import { Skeleton } from '@/components/ui/skeleton'
import { Textarea } from '@/components/ui/textarea'

/** 卡片、表单、提示与占位：站点的内容型组件。 */
export default function ContentShowcase() {
  return (
    <>
      <div className='grid gap-4 lg:grid-cols-2'>
        <Card>
          <CardHeader>
            <CardTitle>为什么想要写博客</CardTitle>
            <CardDescription>
              写作不是把想清楚的东西写下来，而是在写的过程中逐渐想清楚。
            </CardDescription>
            <CardAction>
              <Button variant='ghost' size='icon-sm' aria-label='打开文章'>
                <ArrowUpRight />
              </Button>
            </CardAction>
          </CardHeader>
          <CardContent className='flex flex-wrap gap-1.5'>
            <Badge>写作</Badge>
            <Badge variant='secondary'>设计</Badge>
          </CardContent>
          <CardFooter className='justify-between border-t pt-4'>
            <span className='font-mono text-[10px] text-muted-foreground'>
              2026.11.08 · 阅读 8 分钟
            </span>
            <Button asChild variant='link' size='sm'>
              <a href='#components'>
                阅读文章 <ArrowRight data-icon='inline-end' />
              </a>
            </Button>
          </CardFooter>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>订阅新文章</CardTitle>
            <CardDescription>不定期写一些关于 AI、全栈与设计的笔记。</CardDescription>
            <CardAction>
              <Button variant='ghost' size='icon-sm' aria-label='订阅'>
                <Mail />
              </Button>
            </CardAction>
          </CardHeader>
          <CardContent>
            <InputGroup>
              <InputGroupInput aria-label='邮箱' placeholder='you@example.com' />
              <InputGroupButton type='button' variant='default' size='sm'>
                订阅
              </InputGroupButton>
            </InputGroup>
          </CardContent>
          <CardFooter>
            <p className='text-xs text-muted-foreground'>不会发送垃圾邮件，随时可以退订。</p>
          </CardFooter>
        </Card>
      </div>

      <FieldGroup>
        <Field>
          <FieldLabel htmlFor='design-title'>标题</FieldLabel>
          <Input id='design-title' placeholder='输入内容' />
        </Field>
        <Field>
          <FieldLabel htmlFor='design-summary'>摘要</FieldLabel>
          <Textarea id='design-summary' placeholder='写下你的想法…' />
        </Field>
      </FieldGroup>

      <div className='grid gap-4 lg:grid-cols-2'>
        <Alert variant='info'>
          <Info />
          <AlertTitle>信息提示</AlertTitle>
          <AlertDescription>这是一条说明当前状态的信息，不打断阅读。</AlertDescription>
        </Alert>
        <Alert variant='error'>
          <CircleAlert />
          <AlertTitle>无法保存</AlertTitle>
          <AlertDescription>请检查网络后重试。错误用文字说明，不只依赖颜色。</AlertDescription>
        </Alert>
      </div>

      <div className='flex flex-wrap items-center gap-6'>
        <Avatar size='lg'>
          <AvatarFallback>C</AvatarFallback>
        </Avatar>
        <Separator orientation='vertical' className='h-10' />
        <div className='flex flex-col gap-2'>
          <Skeleton className='h-2.5 w-44' />
          <Skeleton className='h-2.5 w-28' />
        </div>
      </div>
    </>
  )
}
