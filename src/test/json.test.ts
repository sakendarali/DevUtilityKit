import { describe, it, expect } from 'vitest'
import { formatJson, minifyJson, validateJson } from '@/utils/json'

describe('JSON Utilities', () => {
  it('formats valid JSON with custom indentation', () => {
    const raw = '{"a":1,"b":[2,3]}'
    const res = formatJson(raw, 2)
    expect(res.success).toBe(true)
    expect(res.formatted).toBe('{\n  "a": 1,\n  "b": [\n    2,\n    3\n  ]\n}')
  })

  it('minifies JSON properly', () => {
    const formatted = '{\n  "key": "value",\n  "num": 42\n}'
    const res = minifyJson(formatted)
    expect(res.success).toBe(true)
    expect(res.formatted).toBe('{"key":"value","num":42}')
  })

  it('detects syntax errors in invalid JSON', () => {
    const invalid = '{"key": "value",}'
    const res = formatJson(invalid)
    expect(res.success).toBe(false)
    expect(res.error).toBeDefined()
  })

  it('validates JSON correctly', () => {
    expect(validateJson('{"valid": true}').isValid).toBe(true)
    expect(validateJson('invalid json').isValid).toBe(false)
    expect(validateJson('').isValid).toBe(false)
  })

  it('handles empty input gracefully', () => {
    const res = formatJson('')
    expect(res.success).toBe(true)
    expect(res.formatted).toBe('')
  })
})
