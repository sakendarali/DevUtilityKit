export interface CssFormatResult {
  formatted: string
  minified: string
  originalSize: number
  minifiedSize: number
  savingsPercent: number
}

export function formatCss(css: string, indentSpaces: number = 2): string {
  if (!css.trim()) return ''

  const indent = ' '.repeat(indentSpaces)
  let clean = css
    // Remove existing extra whitespace
    .replace(/\s+/g, ' ')
    // Normalize braces and semicolons
    .replace(/{\s*/g, ' {\n')
    .replace(/;\s*/g, ';\n')
    .replace(/\s*}/g, '\n}\n')
    .replace(/,\s*/g, ', ')

  const lines = clean.split('\n')
  let depth = 0
  const resultLines: string[] = []

  for (let rawLine of lines) {
    const line = rawLine.trim()
    if (!line) continue

    if (line.endsWith('}')) {
      depth = Math.max(0, depth - 1)
    }

    resultLines.push(indent.repeat(depth) + line)

    if (line.endsWith('{')) {
      depth++
    }
  }

  return resultLines.join('\n')
}

export function minifyCss(css: string): string {
  if (!css.trim()) return ''

  return css
    // Remove multi-line comments
    .replace(/\/\*[\s\S]*?\*\//g, '')
    // Remove spaces around separators
    .replace(/\s*([{};:,>+~])\s*/g, '$1')
    // Remove extra whitespace
    .replace(/\s+/g, ' ')
    // Remove trailing semicolons before closing brace
    .replace(/;}/g, '}')
    .trim()
}

export function analyzeCss(css: string, indentSpaces = 2): CssFormatResult {
  const formatted = formatCss(css, indentSpaces)
  const minified = minifyCss(css)
  const originalSize = new TextEncoder().encode(css).length
  const minifiedSize = new TextEncoder().encode(minified).length
  const savingsPercent =
    originalSize > 0 ? Math.round(((originalSize - minifiedSize) / originalSize) * 100) : 0

  return {
    formatted,
    minified,
    originalSize,
    minifiedSize,
    savingsPercent,
  }
}
