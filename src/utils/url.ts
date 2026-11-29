export interface QueryParam {
  key: string
  value: string
}

export interface ParsedUrl {
  isValid: boolean
  protocol: string
  host: string
  hostname: string
  port: string
  pathname: string
  search: string
  hash: string
  origin: string
  queryParams: QueryParam[]
  error?: string
}

export function encodeUrl(input: string, mode: 'component' | 'full' = 'component'): string {
  if (!input) return ''
  return mode === 'component' ? encodeURIComponent(input) : encodeURI(input)
}

export function decodeUrl(input: string): { success: boolean; result: string; error?: string } {
  if (!input) return { success: true, result: '' }
  try {
    const result = decodeURIComponent(input.replace(/\+/g, ' '))
    return { success: true, result }
  } catch (err: any) {
    return {
      success: false,
      result: input,
      error: 'Malformed URI sequence: ' + (err.message || 'Invalid encoded characters'),
    }
  }
}

export function parseQueryString(query: string): QueryParam[] {
  let clean = query.trim()
  if (clean.startsWith('?')) {
    clean = clean.slice(1)
  }
  if (!clean) return []

  const pairs = clean.split('&')
  const results: QueryParam[] = []

  for (const pair of pairs) {
    if (!pair) continue
    const eqIdx = pair.indexOf('=')
    if (eqIdx === -1) {
      results.push({ key: decodeURIComponent(pair), value: '' })
    } else {
      const k = pair.slice(0, eqIdx)
      const v = pair.slice(eqIdx + 1)
      results.push({
        key: decodeURIComponent(k),
        value: decodeURIComponent(v),
      })
    }
  }

  return results
}

export function parseFullUrl(urlStr: string): ParsedUrl {
  const trimmed = urlStr.trim()
  if (!trimmed) {
    return {
      isValid: false,
      protocol: '',
      host: '',
      hostname: '',
      port: '',
      pathname: '',
      search: '',
      hash: '',
      origin: '',
      queryParams: [],
      error: 'URL is empty',
    }
  }

  // Prepend https:// if no protocol provided for parsing
  let finalStr = trimmed
  if (!/^[a-zA-Z][a-zA-Z0-9+.-]*:\/\//.test(trimmed)) {
    finalStr = 'https://' + trimmed
  }

  try {
    const parsed = new URL(finalStr)
    const queryParams: QueryParam[] = []
    parsed.searchParams.forEach((value, key) => {
      queryParams.push({ key, value })
    })

    return {
      isValid: true,
      protocol: parsed.protocol,
      host: parsed.host,
      hostname: parsed.hostname,
      port: parsed.port || (parsed.protocol === 'https:' ? '443' : parsed.protocol === 'http:' ? '80' : ''),
      pathname: parsed.pathname,
      search: parsed.search,
      hash: parsed.hash,
      origin: parsed.origin,
      queryParams,
    }
  } catch (err: any) {
    return {
      isValid: false,
      protocol: '',
      host: '',
      hostname: '',
      port: '',
      pathname: '',
      search: '',
      hash: '',
      origin: '',
      queryParams: [],
      error: err.message || 'Invalid URL structure',
    }
  }
}
