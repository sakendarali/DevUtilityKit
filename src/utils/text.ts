export interface TextStatistics {
  characters: number
  charactersNoSpaces: number
  words: number
  lines: number
  paragraphs: number
  readingTimeMinutes: number
  speakingTimeMinutes: number
}

export function computeTextStats(text: string): TextStatistics {
  const characters = text.length
  const charactersNoSpaces = text.replace(/\s/g, '').length
  const words = text.trim() ? (text.trim().match(/\S+/g) || []).length : 0
  const lines = text ? text.split(/\r\n|\r|\n/).length : 0
  const paragraphs = text
    .split(/\n\s*\n/)
    .filter((p) => p.trim().length > 0).length

  const readingTimeMinutes = Math.ceil(words / 200) || (words > 0 ? 1 : 0)
  const speakingTimeMinutes = Math.ceil(words / 130) || (words > 0 ? 1 : 0)

  return {
    characters,
    charactersNoSpaces,
    words,
    lines,
    paragraphs,
    readingTimeMinutes,
    speakingTimeMinutes,
  }
}

export function removeExtraSpaces(text: string): string {
  return text
    .split(/\r?\n/)
    .map((line) => line.replace(/[ \t]+/g, ' ').trim())
    .join('\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim()
}

export function removeDuplicateLines(text: string, caseSensitive = true): string {
  const lines = text.split(/\r?\n/)
  const seen = new Set<string>()
  const result: string[] = []

  for (const line of lines) {
    const key = caseSensitive ? line : line.toLowerCase()
    if (!seen.has(key)) {
      seen.add(key)
      result.push(line)
    }
  }

  return result.join('\n')
}

// Case conversions
function getWords(input: string): string[] {
  return (
    input
      .replace(/([a-z])([A-Z])/g, '$1 $2')
      .replace(/[_\-.]+/g, ' ')
      .match(/[a-zA-Z0-9]+/g) || []
  )
}

export function toCamelCase(input: string): string {
  const words = getWords(input)
  if (words.length === 0) return ''
  return (
    words[0].toLowerCase() +
    words
      .slice(1)
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
      .join('')
  )
}

export function toPascalCase(input: string): string {
  const words = getWords(input)
  return words
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
    .join('')
}

export function toSnakeCase(input: string): string {
  return getWords(input)
    .map((w) => w.toLowerCase())
    .join('_')
}

export function toKebabCase(input: string): string {
  return getWords(input)
    .map((w) => w.toLowerCase())
    .join('-')
}

export function toConstantCase(input: string): string {
  return getWords(input)
    .map((w) => w.toUpperCase())
    .join('_')
}

export function toTitleCase(input: string): string {
  return input.replace(
    /\w\S*/g,
    (txt) => txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase()
  )
}

export function toSentenceCase(input: string): string {
  const lower = input.toLowerCase()
  return lower.replace(/(^\s*\w|[.!?]\s*\w)/g, (c) => c.toUpperCase())
}

export function toDotCase(input: string): string {
  return getWords(input)
    .map((w) => w.toLowerCase())
    .join('.')
}
