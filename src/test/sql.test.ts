import { describe, it, expect } from 'vitest'
import { formatSql } from '@/utils/sql'

describe('SQL Formatter Utilities', () => {
  it('uppercases SQL keywords and indents clauses', () => {
    const raw = 'select id, name from users where active = true order by id desc'
    const formatted = formatSql(raw, 2)
    expect(formatted).toContain('SELECT')
    expect(formatted).toContain('FROM')
    expect(formatted).toContain('WHERE')
    expect(formatted).toContain('ORDER BY')
    expect(formatted).toContain('DESC')
  })

  it('handles empty SQL string', () => {
    expect(formatSql('')).toBe('')
  })
})
