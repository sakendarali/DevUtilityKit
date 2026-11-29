import { describe, it, expect } from 'vitest'
import { encodeUrl, decodeUrl, parseQueryString, parseFullUrl } from '@/utils/url'

describe('URL Utilities', () => {
  it('encodes and decodes URI components', () => {
    const raw = 'hello world & special/chars?'
    const encoded = encodeUrl(raw, 'component')
    expect(encoded).toBe('hello%20world%20%26%20special%2Fchars%3F')

    const decoded = decodeUrl(encoded)
    expect(decoded.success).toBe(true)
    expect(decoded.result).toBe(raw)
  })

  it('parses query string key-values correctly', () => {
    const qs = '?search=vitest&page=2&tags=react&tags=ts'
    const params = parseQueryString(qs)
    expect(params.length).toBe(4)
    expect(params[0]).toEqual({ key: 'search', value: 'vitest' })
    expect(params[1]).toEqual({ key: 'page', value: '2' })
  })

  it('parses full URL parts correctly', () => {
    const url = 'https://api.github.com:8443/repos/facebook/react?tab=issues#anchor'
    const parsed = parseFullUrl(url)
    expect(parsed.isValid).toBe(true)
    expect(parsed.protocol).toBe('https:')
    expect(parsed.hostname).toBe('api.github.com')
    expect(parsed.port).toBe('8443')
    expect(parsed.pathname).toBe('/repos/facebook/react')
    expect(parsed.hash).toBe('#anchor')
    expect(parsed.queryParams.length).toBe(1)
    expect(parsed.queryParams[0]).toEqual({ key: 'tab', value: 'issues' })
  })

  it('handles invalid URL gracefully', () => {
    const parsed = parseFullUrl('')
    expect(parsed.isValid).toBe(false)
  })
})
