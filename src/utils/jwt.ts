export interface DecodedJwt {
  validFormat: boolean
  rawHeader: string
  rawPayload: string
  rawSignature: string
  header: Record<string, any> | null
  payload: Record<string, any> | null
  isExpired: boolean | null
  expiresAt: Date | null
  issuedAt: Date | null
  notBefore: Date | null
  error?: string
}

function base64UrlDecode(str: string): string {
  let base64 = str.replace(/-/g, '+').replace(/_/g, '/')
  while (base64.length % 4) {
    base64 += '='
  }
  const binary = atob(base64)
  const bytes = new Uint8Array(binary.length)
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i)
  }
  return new TextDecoder().decode(bytes)
}

export function decodeJwt(token: string): DecodedJwt {
  const trimmed = token.trim()
  if (!trimmed) {
    return {
      validFormat: false,
      rawHeader: '',
      rawPayload: '',
      rawSignature: '',
      header: null,
      payload: null,
      isExpired: null,
      expiresAt: null,
      issuedAt: null,
      notBefore: null,
      error: 'Token is empty',
    }
  }

  const parts = trimmed.split('.')
  if (parts.length !== 3) {
    return {
      validFormat: false,
      rawHeader: parts[0] || '',
      rawPayload: parts[1] || '',
      rawSignature: parts[2] || '',
      header: null,
      payload: null,
      isExpired: null,
      expiresAt: null,
      issuedAt: null,
      notBefore: null,
      error: `Invalid JWT structure: Token has ${parts.length} part(s); standard JWT requires exactly 3 dot-separated segments (header.payload.signature).`,
    }
  }

  try {
    const headerStr = base64UrlDecode(parts[0])
    const payloadStr = base64UrlDecode(parts[1])

    const header = JSON.parse(headerStr)
    const payload = JSON.parse(payloadStr)

    let expiresAt: Date | null = null
    let isExpired: boolean | null = null
    if (typeof payload.exp === 'number') {
      expiresAt = new Date(payload.exp * 1000)
      isExpired = expiresAt.getTime() < Date.now()
    }

    let issuedAt: Date | null = null
    if (typeof payload.iat === 'number') {
      issuedAt = new Date(payload.iat * 1000)
    }

    let notBefore: Date | null = null
    if (typeof payload.nbf === 'number') {
      notBefore = new Date(payload.nbf * 1000)
    }

    return {
      validFormat: true,
      rawHeader: parts[0],
      rawPayload: parts[1],
      rawSignature: parts[2],
      header,
      payload,
      isExpired,
      expiresAt,
      issuedAt,
      notBefore,
    }
  } catch (err: any) {
    return {
      validFormat: false,
      rawHeader: parts[0],
      rawPayload: parts[1],
      rawSignature: parts[2],
      header: null,
      payload: null,
      isExpired: null,
      expiresAt: null,
      issuedAt: null,
      notBefore: null,
      error: 'Failed to parse JSON Web Token: ' + (err.message || 'Invalid base64url encoding or JSON structure'),
    }
  }
}
