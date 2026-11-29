import { describe, it, expect } from 'vitest'
import { generateUuidV4, isValidUuid, formatUuid, generateMultipleUuids } from '@/utils/uuid'

describe('UUID Utilities', () => {
  it('generates a valid RFC 4122 v4 UUID', () => {
    const id = generateUuidV4()
    expect(id).toMatch(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i)
    expect(isValidUuid(id)).toBe(true)
  })

  it('validates UUIDs correctly', () => {
    expect(isValidUuid('550e8400-e29b-41d4-a716-446655440000')).toBe(true)
    expect(isValidUuid('{550e8400-e29b-41d4-a716-446655440000}')).toBe(true)
    expect(isValidUuid('invalid-uuid-string')).toBe(false)
    expect(isValidUuid('')).toBe(false)
  })

  it('formats UUIDs with options (uppercase, no hyphens, braces)', () => {
    const raw = '550e8400-e29b-41d4-a716-446655440000'
    expect(formatUuid(raw, { uppercase: true })).toBe('550E8400-E29B-41D4-A716-446655440000')
    expect(formatUuid(raw, { removeHyphens: true })).toBe('550e8400e29b41d4a716446655440000')
    expect(formatUuid(raw, { wrapInBraces: true })).toBe('{550e8400-e29b-41d4-a716-446655440000}')
  })

  it('generates multiple unique UUIDs', () => {
    const list = generateMultipleUuids(10)
    expect(list.length).toBe(10)
    const unique = new Set(list)
    expect(unique.size).toBe(10)
  })
})
