export interface CsvResult {
  success: boolean
  csv?: string
  rowCount?: number
  headers?: string[]
  error?: string
}

function flattenObject(obj: any, prefix = ''): Record<string, any> {
  const result: Record<string, any> = {}

  for (const key of Object.keys(obj)) {
    const propName = prefix ? `${prefix}.${key}` : key
    const val = obj[key]

    if (val !== null && typeof val === 'object' && !Array.isArray(val) && !(val instanceof Date)) {
      Object.assign(result, flattenObject(val, propName))
    } else if (Array.isArray(val)) {
      result[propName] = JSON.stringify(val)
    } else {
      result[propName] = val
    }
  }

  return result
}

function escapeCsvCell(val: any): string {
  if (val === null || val === undefined) return ''
  const str = String(val)
  if (str.includes(',') || str.includes('"') || str.includes('\n') || str.includes('\r')) {
    return `"${str.replace(/"/g, '""')}"`
  }
  return str
}

export function jsonToCsv(jsonInput: string): CsvResult {
  const trimmed = jsonInput.trim()
  if (!trimmed) {
    return { success: true, csv: '', rowCount: 0, headers: [] }
  }

  let data: any
  try {
    data = JSON.parse(trimmed)
  } catch (err: any) {
    return { success: false, error: 'Invalid JSON input: ' + err.message }
  }

  const items: any[] = Array.isArray(data) ? data : [data]
  if (items.length === 0) {
    return { success: true, csv: '', rowCount: 0, headers: [] }
  }

  const flattenedRows = items.map((item) => (typeof item === 'object' && item !== null ? flattenObject(item) : { value: item }))

  // Collect all unique headers
  const headerSet = new Set<string>()
  flattenedRows.forEach((row) => {
    Object.keys(row).forEach((k) => headerSet.add(k))
  })

  const headers = Array.from(headerSet)
  const csvLines: string[] = []

  // Header row
  csvLines.push(headers.map(escapeCsvCell).join(','))

  // Data rows
  for (const row of flattenedRows) {
    const line = headers.map((h) => escapeCsvCell(row[h]))
    csvLines.push(line.join(','))
  }

  return {
    success: true,
    csv: csvLines.join('\n'),
    rowCount: flattenedRows.length,
    headers,
  }
}
