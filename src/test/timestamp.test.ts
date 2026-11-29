import { describe, it, expect } from 'vitest'
import { parseTimestamp } from '@/utils/timestamp'

describe('Timestamp Utilities', () => {
  it('parses numeric epoch seconds', () => {
    // 1704067200 = 2024-01-01T00:00:00.000Z
    const info = parseTimestamp('1704067200')
    expect(info).not.toBeNull()
    expect(info?.seconds).toBe(1704067200)
    expect(info?.iso).toBe('2024-01-01T00:00:00.000Z')
  })

  it('parses numeric epoch milliseconds', () => {
    const info = parseTimestamp('1704067200000')
    expect(info).not.toBeNull()
    expect(info?.seconds).toBe(1704067200)
    expect(info?.milliseconds).toBe(1704067200000)
  })

  it('parses ISO date strings', () => {
    const info = parseTimestamp('2024-06-15T12:00:00Z')
    expect(info).not.toBeNull()
    expect(info?.iso).toBe('2024-06-15T12:00:00.000Z')
  })

  it('returns null on invalid inputs', () => {
    expect(parseTimestamp('invalid-date')).toBeNull()
    expect(parseTimestamp('')).toBeNull()
  })
})
