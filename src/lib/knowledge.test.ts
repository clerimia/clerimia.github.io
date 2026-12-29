import { describe, expect, it } from 'vitest'

import { knowledgeMeta, knowledgeUrl } from '@/lib/knowledge'
import { makeEntry } from '@/lib/test-fixtures'

describe('knowledgeUrl', () => {
  it('普通博客文章走 /blog', () => {
    expect(knowledgeUrl(makeEntry({ id: 'hello', collection: 'blog' }))).toBe('/blog/hello')
  })

  it('迁到 musings 的长文按公开地址给出 /musings', () => {
    const entry = makeEntry({ id: 'essay', collection: 'blog', section: 'essays' })

    expect(knowledgeUrl(entry)).toBe('/musings/essay')
  })

  it('notes 与 musings 各自保留自己的路径', () => {
    expect(knowledgeUrl(makeEntry({ id: 'note', collection: 'notes' }))).toBe('/notes/note')
    expect(knowledgeUrl(makeEntry({ id: 'musing', collection: 'musings' }))).toBe('/musings/musing')
  })
})

describe('knowledgeMeta', () => {
  it('输出公开字段，缺省值回落到 null', () => {
    const meta = knowledgeMeta(makeEntry({ id: 'hello', collection: 'blog' }))

    expect(meta.collection).toBe('blog')
    expect(meta.id).toBe('hello')
    expect(meta.url).toBe('/blog/hello')
    expect(meta.title).toBeNull()
    expect(meta.description).toBeNull()
    expect(meta.updatedDate).toBeNull()
    expect(meta.language).toBe('zh-CN')
  })

  it('日期转成 ISO 字符串，section 仅在存在时出现', () => {
    const meta = knowledgeMeta(
      makeEntry({
        id: 'essay',
        collection: 'blog',
        section: 'essays',
        publishDate: new Date('2026-01-02T00:00:00.000Z'),
        updatedDate: new Date('2026-02-03T00:00:00.000Z')
      })
    )

    expect(meta.publishDate).toBe('2026-01-02T00:00:00.000Z')
    expect(meta.updatedDate).toBe('2026-02-03T00:00:00.000Z')
    expect(meta.section).toBe('essays')
    expect(meta.url).toBe('/musings/essay')
  })
})
