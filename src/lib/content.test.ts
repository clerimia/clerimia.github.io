import { describe, expect, it } from 'vitest'

import { getUniqueTagsWithCount, groupCollectionsByYear, sortMDByDate } from '@/lib/content'
import { makeEntry } from '@/lib/test-fixtures'

describe('sortMDByDate', () => {
  it('按更新时间倒序，没有更新时间时回落到发布日期', () => {
    const older = makeEntry({ id: 'older', publishDate: new Date('2026-01-01') })
    const newer = makeEntry({ id: 'newer', publishDate: new Date('2026-05-01') })
    const updated = makeEntry({
      id: 'updated',
      publishDate: new Date('2025-01-01'),
      updatedDate: new Date('2026-09-01')
    })

    expect(sortMDByDate([older, newer, updated]).map((entry) => entry.id)).toEqual([
      'updated',
      'newer',
      'older'
    ])
  })
})

describe('groupCollectionsByYear', () => {
  it('按年份分组并以年份倒序排列', () => {
    const first = makeEntry({ id: 'a', publishDate: new Date('2026-03-01') })
    const second = makeEntry({ id: 'b', publishDate: new Date('2025-06-01') })
    const third = makeEntry({ id: 'c', publishDate: new Date('2026-11-01') })

    const groups = groupCollectionsByYear([first, second, third])

    expect(groups.map(([year]) => year)).toEqual([2026, 2025])
    expect(groups[0][1].map((entry) => entry.id)).toEqual(['a', 'c'])
  })

  it('没有日期的条目不进入任何分组', () => {
    const undated = makeEntry({ id: 'undated', publishDate: undefined })

    expect(groupCollectionsByYear([undated])).toEqual([])
  })
})

describe('getUniqueTagsWithCount', () => {
  it('统计标签出现次数并按次数倒序', () => {
    const entries = [
      makeEntry({ tags: ['AI', '设计'] }),
      makeEntry({ tags: ['AI'] }),
      makeEntry({ tags: ['AI', '写作'] })
    ]

    expect(getUniqueTagsWithCount(entries)).toEqual([
      ['AI', 3],
      ['设计', 1],
      ['写作', 1]
    ])
  })
})
