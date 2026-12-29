import { describe, expect, it } from 'vitest'

import { contentSections, getEntrySection, getTagUrl, sectionTitles } from '@/lib/tags'
import { makeEntry } from '@/lib/test-fixtures'

describe('getEntrySection', () => {
  it('长文并入 musings，其余按集合归属', () => {
    expect(getEntrySection(makeEntry({ collection: 'blog', section: 'essays' }))).toBe('musings')
    expect(getEntrySection(makeEntry({ collection: 'blog' }))).toBe('blog')
    expect(getEntrySection(makeEntry({ collection: 'notes' }))).toBe('notes')
    expect(getEntrySection(makeEntry({ collection: 'musings' }))).toBe('musings')
  })
})

describe('getTagUrl', () => {
  it('无标签时给出标签页地址，带标签时做 URL 编码', () => {
    expect(getTagUrl('blog')).toBe('/blog/tags')
    expect(getTagUrl('blog', 'AI')).toBe('/blog/tags/AI')
    expect(getTagUrl('notes', '设计')).toBe('/notes/tags/%E8%AE%BE%E8%AE%A1')
  })
})

describe('内容分区常量', () => {
  it('分区与标题一一对应', () => {
    expect(contentSections).toEqual(['blog', 'notes', 'musings'])
    expect(Object.keys(sectionTitles)).toEqual([...contentSections])
  })
})
