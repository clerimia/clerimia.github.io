import { describe, expect, it } from 'vitest'

import { absoluteUrl, buildJsonLd, serializeJsonLd } from '@/lib/seo'

const site = new URL('https://clerimia.github.io')

describe('absoluteUrl', () => {
  it('以站点地址拼接绝对路径', () => {
    expect(absoluteUrl('/blog/hello', site)).toBe('https://clerimia.github.io/blog/hello')
  })
})

describe('buildJsonLd', () => {
  it('不带发布日期时只输出站点、站点与页面三个节点', () => {
    const graph = buildJsonLd({
      site,
      pathname: '/blog/hello',
      title: '你好，世界',
      description: '第一篇文章'
    })['@graph'] as Record<string, unknown>[]

    expect(graph.map((node) => node['@type'])).toEqual(['Person', 'WebSite', 'WebPage'])
  })

  it('带发布日期时补上文章节点与关键词', () => {
    const graph = buildJsonLd({
      site,
      pathname: '/blog/hello',
      title: '你好，世界',
      description: '第一篇文章',
      publishedDate: '2026-01-02T00:00:00.000Z',
      updatedDate: '2026-02-03T00:00:00.000Z',
      tags: ['AI', '写作']
    })['@graph'] as Record<string, unknown>[]

    const article = graph.find((node) => node['@type'] === 'BlogPosting') as Record<string, unknown>

    expect(article.datePublished).toBe('2026-01-02T00:00:00.000Z')
    expect(article.dateModified).toBe('2026-02-03T00:00:00.000Z')
    expect(article.keywords).toBe('AI, 写作')
  })

  it('sameAs 只收外部身份地址，不收站内 RSS', () => {
    const graph = buildJsonLd({ site, pathname: '/', title: 'clerimia' })['@graph'] as Record<
      string,
      unknown
    >[]

    const person = graph.find((node) => node['@type'] === 'Person') as Record<string, unknown>

    expect(person.sameAs).toEqual(['https://github.com/clerimia', 'https://x.com/clerimia04'])
  })
})

describe('serializeJsonLd', () => {
  it('转义尖括号，避免提前闭合脚本标签', () => {
    expect(serializeJsonLd({ name: '<script>' })).toBe('{"name":"\\u003cscript>"}')
  })
})
