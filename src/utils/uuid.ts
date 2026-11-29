export interface UuidOptions {
  uppercase?: boolean
  removeHyphens?: boolean
  wrapInBraces?: boolean
}

/**
 * Generates an RFC 4122 Version 4 UUID using crypto.randomUUID or fallback
 */
export function generateUuidV4(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID()
  }

  // Cryptographically secure fallback using crypto.getRandomValues
  if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
    const bytes = new Uint8Array(16)
    crypto.getRandomValues(bytes)
    bytes[6] = (bytes[6] & 0x0f) | 0x40 // Version 4
    bytes[8] = (bytes[8] & 0x3f) | 0x80 // Variant 10xx

    const hex = Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('')
    return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`
  }

  // Math.random fallback for non-crypto environments
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0
    const v = c === 'x' ? r : (r & 0x3) | 0x8
    return v.toString(16)
  })
}

export function formatUuid(uuid: string, options: UuidOptions = {}): string {
  let result = uuid
  if (options.removeHyphens) {
    result = result.replace(/-/g, '')
  }
  if (options.uppercase) {
    result = result.toUpperCase()
  } else {
    result = result.toLowerCase()
  }
  if (options.wrapInBraces) {
    result = `{${result}}`
  }
  return result
}

export function generateMultipleUuids(count: number, options: UuidOptions = {}): string[] {
  const safeCount = Math.max(1, Math.min(count, 500))
  const list: string[] = []
  for (let i = 0; i < safeCount; i++) {
    list.push(formatUuid(generateUuidV4(), options))
  }
  return list
}

export function isValidUuid(str: string): boolean {
  const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i
  const clean = str.trim().replace(/^\{|\}$/g, '')
  return uuidRegex.test(clean)
}
