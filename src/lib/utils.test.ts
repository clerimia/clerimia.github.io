import { describe, expect, it } from 'vitest'

import { cn } from '@/lib/utils'

describe('cn', () => {
  it('拼接类名', () => {
    expect(cn('flex', 'items-center')).toBe('flex items-center')
  })

  it('冲突的 Tailwind 类保留最后一个', () => {
    expect(cn('p-2', 'p-4')).toBe('p-4')
  })

  it('忽略假值', () => {
    const isHidden = false
    expect(cn('flex', isHidden && 'hidden', undefined, null)).toBe('flex')
  })
})
