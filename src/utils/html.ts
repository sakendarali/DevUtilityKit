const HTML_ENTITIES: Record<string, string> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
  '/': '&#x2F;',
  '`': '&#x60;',
  '=': '&#x3D;',
}

export function encodeHtmlEntities(input: string, encodeAll = false): string {
  if (!input) return ''

  if (encodeAll) {
    // Encode every non-alphanumeric character as decimal or hex entity
    return input.replace(/[^\w\s]/g, (c) => `&#${c.charCodeAt(0)};`)
  }

  return input.replace(/[&<>"'`=/]/g, (c) => HTML_ENTITIES[c] || c)
}

export function decodeHtmlEntities(input: string): string {
  if (!input) return ''

  // Use DOMParser or standard textarea decoder in browser
  if (typeof DOMParser !== 'undefined') {
    const doc = new DOMParser().parseFromString(input, 'text/html')
    return doc.documentElement.textContent || ''
  }

  // Regex fallback for non-DOM / test environments
  return input
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&#x2F;/gi, '/')
    .replace(/&#x60;/gi, '`')
    .replace(/&#x3D;/gi, '=')
    .replace(/&#(\d+);/g, (_, dec) => String.fromCharCode(parseInt(dec, 10)))
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCharCode(parseInt(hex, 16)))
}
