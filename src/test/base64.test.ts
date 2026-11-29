import { describe, it, expect } from 'vitest'
import { encodeBase64, decodeBase64 } from '@/utils/base64'

describe('Base64 Utilities', () => {
  it('encodes and decodes standard ASCII text', () => {
    const text = 'Hello, World!'
    const enc = encodeBase64(text)
    expect(enc.success).toBe(true)
    expect(enc.result).toBe('SGVsbG8sIFdvcmxkIQ==')

    const dec = decodeBase64(enc.result)
    expect(dec.success).toBe(true)
    expect(dec.result).toBe(text)
  })

  it('encodes and decodes Unicode and emojis', () => {
    const text = 'DevUtilityKit 🚀✨ — 100% Client-Side'
    const enc = encodeBase64(text)
    expect(enc.success).toBe(true)

    const dec = decodeBase64(enc.result)
    expect(dec.success).toBe(true)
    expect(dec.result).toBe(text)
  })

  it('handles invalid Base64 input gracefully', () => {
    const invalid = 'NotValidBase64!!@@'
    const dec = decodeBase64(invalid)
    expect(dec.success).toBe(false)
    expect(dec.error).toBeDefined()
  })

  it('handles empty input', () => {
    expect(encodeBase64('').result).toBe('')
    expect(decodeBase64('').result).toBe('')
  })
})
