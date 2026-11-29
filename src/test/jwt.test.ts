import { describe, it, expect } from 'vitest'
import { decodeJwt } from '@/utils/jwt'

describe('JWT Decoder Utilities', () => {
  const sampleJwt =
    'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyLCJleHAiOjE5OTk5OTk5OTl9.4fG6Sg56jRkR8'

  it('decodes valid 3-part JWT header and payload claims', () => {
    const res = decodeJwt(sampleJwt)
    expect(res.validFormat).toBe(true)
    expect(res.header).toEqual({ alg: 'HS256', typ: 'JWT' })
    expect(res.payload?.sub).toBe('1234567890')
    expect(res.payload?.name).toBe('John Doe')
    expect(res.expiresAt).not.toBeNull()
  })

  it('detects malformed JWT tokens with missing segments', () => {
    const malformed = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.invalid'
    const res = decodeJwt(malformed)
    expect(res.validFormat).toBe(false)
    expect(res.error).toContain('standard JWT requires exactly 3')
  })

  it('handles empty input gracefully', () => {
    const res = decodeJwt('')
    expect(res.validFormat).toBe(false)
    expect(res.error).toBe('Token is empty')
  })
})
