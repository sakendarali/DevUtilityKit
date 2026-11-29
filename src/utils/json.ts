export interface JsonFormatResult {
  success: boolean
  formatted?: string
  error?: string
  errorLine?: number
  errorColumn?: number
}

export function formatJson(input: string, indent: number | string = 2): JsonFormatResult {
  if (!input.trim()) {
    return { success: true, formatted: '' }
  }

  try {
    const parsed = JSON.parse(input)
    const formatted = JSON.stringify(parsed, null, indent)
    return { success: true, formatted }
  } catch (err: any) {
    const message = err.message || 'Invalid JSON syntax'
    let errorLine: number | undefined
    let errorColumn: number | undefined

    // Try to extract line and column from error message
    // e.g. "Unexpected token } in JSON at position 42" or "at line 2 column 5"
    const lineColMatch = message.match(/line (\d+) column (\d+)/i)
    if (lineColMatch) {
      errorLine = parseInt(lineColMatch[1], 10)
      errorColumn = parseInt(lineColMatch[2], 10)
    } else {
      const posMatch = message.match(/position (\d+)/i)
      if (posMatch) {
        const pos = parseInt(posMatch[1], 10)
        const lines = input.substring(0, pos).split('\n')
        errorLine = lines.length
        errorColumn = lines[lines.length - 1].length + 1
      }
    }

    return {
      success: false,
      error: message,
      errorLine,
      errorColumn,
    }
  }
}

export function minifyJson(input: string): JsonFormatResult {
  if (!input.trim()) {
    return { success: true, formatted: '' }
  }

  try {
    const parsed = JSON.parse(input)
    const formatted = JSON.stringify(parsed)
    return { success: true, formatted }
  } catch (err: any) {
    return {
      success: false,
      error: err.message || 'Invalid JSON syntax',
    }
  }
}

export function validateJson(input: string): { isValid: boolean; error?: string } {
  if (!input.trim()) return { isValid: false, error: 'Input is empty' }
  try {
    JSON.parse(input)
    return { isValid: true }
  } catch (err: any) {
    return { isValid: false, error: err.message }
  }
}
