import { describe, expect, it } from 'vitest'

import { getMusingUrl, getPostSectionUrl, getPostUrl } from '@/lib/posts'
import { makeEntry } from '@/lib/test-fixtures'

describe('getPostUrl', () => {
  it('博客文章地址是 /blog/{id}', () => {
    expect(getPostUrl(makeEntry({ id: 'hello', collection: 'blog' }))).toBe('/blog/hello')
  })
})

describe('getPostSectionUrl', () => {
  it('长文归到 musings，其余归到 blog', () => {
    expect(getPostSectionUrl(makeEntry({ id: 'a', section: 'essays' }))).toBe('/musings')
    expect(getPostSectionUrl(makeEntry({ id: 'b' }))).toBe('/blog')
  })
})

describe('getMusingUrl', () => {
  it('按所在集合给出地址', () => {
    expect(getMusingUrl(makeEntry({ id: 'a', collection: 'blog' }))).toBe('/blog/a')
    expect(getMusingUrl(makeEntry({ id: 'b', collection: 'musings' }))).toBe('/musings/b')
  })
})
