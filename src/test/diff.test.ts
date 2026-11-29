import { describe, it, expect } from 'vitest'
import { compareJson } from '@/utils/diff'

describe('JSON Diff Utilities', () => {
  it('detects added, removed, and changed properties', () => {
    const left = JSON.stringify({
      title: 'DevUtilityKit',
      version: '1.0.0',
      deprecatedProp: true,
    })
    const right = JSON.stringify({
      title: 'DevUtilityKit',
      version: '1.1.0',
      newFeature: 'Diff Checker',
    })

    const res = compareJson(left, right)
    expect(res.isValid).toBe(true)
    expect(res.addedCount).toBe(1)
    expect(res.removedCount).toBe(1)
    expect(res.changedCount).toBe(1)

    const added = res.differences.find((d) => d.type === 'added')
    expect(added?.path).toBe('newFeature')

    const removed = res.differences.find((d) => d.type === 'removed')
    expect(removed?.path).toBe('deprecatedProp')

    const changed = res.differences.find((d) => d.type === 'changed')
    expect(changed?.path).toBe('version')
    expect(changed?.oldValue).toBe('1.0.0')
    expect(changed?.newValue).toBe('1.1.0')
  })

  it('reports zero differences for identical JSON documents', () => {
    const doc = JSON.stringify({ a: 1, b: [2, 3] })
    const res = compareJson(doc, doc)
    expect(res.isValid).toBe(true)
    expect(res.differences.length).toBe(0)
  })

  it('rejects invalid JSON documents', () => {
    const res = compareJson('{invalid', '{}')
    expect(res.isValid).toBe(false)
    expect(res.error).toBeDefined()
  })
})
