export type HashAlgorithm = 'SHA-256' | 'SHA-384' | 'SHA-512'

/**
 * Computes a cryptographic hash using the browser's native Web Crypto API.
 */
export async function computeHash(
  data: string | ArrayBuffer,
  algorithm: HashAlgorithm
): Promise<string> {
  const subtle = window.crypto?.subtle
  if (!subtle) {
    throw new Error('Web Crypto API is not supported in this browser environment.')
  }

  const buffer =
    typeof data === 'string' ? new TextEncoder().encode(data) : data

  const hashBuffer = await subtle.digest(algorithm, buffer)
  const hashArray = Array.from(new Uint8Array(hashBuffer))
  return hashArray.map((b) => b.toString(16).padStart(2, '0')).join('')
}

export async function computeAllHashes(
  data: string | ArrayBuffer
): Promise<{ sha256: string; sha384: string; sha512: string }> {
  const [sha256, sha384, sha512] = await Promise.all([
    computeHash(data, 'SHA-256'),
    computeHash(data, 'SHA-384'),
    computeHash(data, 'SHA-512'),
  ])

  return { sha256, sha384, sha512 }
}
