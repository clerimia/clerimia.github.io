import type { CollectionEntry, CollectionKey } from 'astro:content'

export type EntryOverrides<K extends CollectionKey = CollectionKey> = {
  id?: string
  collection?: K
  publishDate?: Date | undefined
  updatedDate?: Date | undefined
  tags?: string[]
  section?: 'essays' | undefined
  title?: string | undefined
  description?: string | undefined
  language?: string | undefined
}

/**
 * 构造一条最小内容条目：只补齐被测函数真正读到的字段，
 * 其余字段留空，避免测试跟着内容 schema 一起变。
 */
export function makeEntry<K extends CollectionKey = 'blog'>(
  overrides: EntryOverrides<K> = {}
): CollectionEntry<K> {
  const {
    id = 'entry',
    collection = 'blog' as K,
    updatedDate,
    tags = [],
    section,
    title,
    description,
    language
  } = overrides

  // 显式传入 undefined 表示「没有这个日期」，与不传要区分开。
  const publishDate =
    'publishDate' in overrides ? overrides.publishDate : new Date('2026-01-01T00:00:00.000Z')

  return {
    id,
    collection,
    body: '',
    data: {
      publishDate,
      updatedDate,
      tags,
      section,
      title,
      description,
      language
    }
  } as unknown as CollectionEntry<K>
}
