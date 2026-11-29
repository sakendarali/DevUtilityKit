const SQL_KEYWORDS = [
  'SELECT',
  'FROM',
  'WHERE',
  'AND',
  'OR',
  'GROUP BY',
  'ORDER BY',
  'HAVING',
  'LIMIT',
  'OFFSET',
  'JOIN',
  'LEFT JOIN',
  'RIGHT JOIN',
  'INNER JOIN',
  'FULL JOIN',
  'CROSS JOIN',
  'ON',
  'AS',
  'INSERT INTO',
  'VALUES',
  'UPDATE',
  'SET',
  'DELETE FROM',
  'CREATE TABLE',
  'DROP TABLE',
  'ALTER TABLE',
  'UNION ALL',
  'UNION',
  'IN',
  'EXISTS',
  'BETWEEN',
  'LIKE',
  'IS NULL',
  'IS NOT NULL',
  'DISTINCT',
  'CASE',
  'WHEN',
  'THEN',
  'ELSE',
  'END',
  'ASC',
  'DESC',
]

const MAJOR_CLAUSES = [
  'SELECT',
  'FROM',
  'WHERE',
  'GROUP BY',
  'ORDER BY',
  'HAVING',
  'LIMIT',
  'OFFSET',
  'JOIN',
  'LEFT JOIN',
  'RIGHT JOIN',
  'INNER JOIN',
  'SET',
  'VALUES',
]

export function formatSql(sql: string, indentSpaces = 2): string {
  if (!sql.trim()) return ''

  const indent = ' '.repeat(indentSpaces)
  let clean = sql
    .replace(/\s+/g, ' ')
    .trim()

  // Uppercase keywords
  for (const kw of SQL_KEYWORDS) {
    const regex = new RegExp(`\\b${kw}\\b`, 'gi')
    clean = clean.replace(regex, kw)
  }

  // Insert line breaks before major clauses
  for (const clause of MAJOR_CLAUSES) {
    const regex = new RegExp(`\\s+(${clause})\\b`, 'g')
    clean = clean.replace(regex, '\n$1')
  }

  // Format comma separated fields in SELECT or clauses
  clean = clean.replace(/,\s*/g, ',\n' + indent)

  // Indent lines that don't start with a major clause
  const lines = clean.split('\n')
  const formattedLines: string[] = []

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim()
    if (!line) continue

    const startsWithMajor = MAJOR_CLAUSES.some((c) => line.startsWith(c))
    if (i === 0 || startsWithMajor) {
      formattedLines.push(line)
    } else {
      formattedLines.push(indent + line)
    }
  }

  return formattedLines.join('\n')
}
