import { describe, it, expect } from 'vitest'
import { parseCronExpression } from '@/utils/cron'

describe('Cron Parser Utilities', () => {
  it('parses every 15 minutes schedule', () => {
    const res = parseCronExpression('*/15 * * * *')
    expect(res.isValid).toBe(true)
    expect(res.description).toContain('every 15 minutes')
    expect(res.fields.length).toBe(5)
    expect(res.nextRuns.length).toBe(5)
  })

  it('parses weekday schedules', () => {
    const res = parseCronExpression('0 9 * * 1-5')
    expect(res.isValid).toBe(true)
    expect(res.description).toContain('Monday through Friday')
    expect(res.nextRuns.length).toBe(5)
  })

  it('rejects invalid field counts', () => {
    const res = parseCronExpression('* * *')
    expect(res.isValid).toBe(false)
    expect(res.error).toBeDefined()
  })
})
