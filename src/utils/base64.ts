export interface Base64Result {
  success: boolean
  result: string
  error?: string
}

/**
 * Encodes a UTF-8 string into Base64 format safely.
 */
export function encodeBase64(input: string): Base64Result {
  if (!input) {
    return { success: true, result: '' }
  }

  try {
    // Robust UTF-8 handling via TextEncoder
    const bytes = new TextEncoder().encode(input)
    let binary = ''
    const len = bytes.byteLength
    for (let i = 0; i < len; i++) {
      binary += String.fromCharCode(bytes[i])
    }
    const encoded = btoa(binary)
    return { success: true, result: encoded }
  } catch (err: any) {
    return { success: false, result: '', error: err.message || 'Failed to encode text to Base64' }
  }
}

/**
 * Decodes a Base64 string into a UTF-8 string safely.
 */
export function decodeBase64(input: string): Base64Result {
  const sanitized = input.trim().replace(/\s+/g, '')
  if (!sanitized) {
    return { success: true, result: '' }
  }

  // Basic regex check for valid base64 chars
  if (!/^[A-Za-z0-9+/=]+$/.test(sanitized)) {
    return { success: false, result: '', error: 'Input contains invalid Base64 characters' }
  }

  try {
    const binary = atob(sanitized)
    const bytes = new Uint8Array(binary.length)
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i)
    }
    const decoded = new TextDecoder().decode(bytes)
    return { success: true, result: decoded }
  } catch (err: any) {
    return {
      success: false,
      result: '',
      error: 'Malformed Base64 payload or non-UTF8 sequence: ' + (err.message || 'Invalid string'),
    }
  }
}
