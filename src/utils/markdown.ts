export function renderMarkdownToSafeHtml(md: string): string {
  if (!md) return ''

  // First escape raw HTML tags to prevent XSS
  let escaped = md
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')

  // Fenced Code blocks ```lang ... ```
  escaped = escaped.replace(/```([a-zA-Z0-9_-]*)\n([\s\S]*?)```/g, (_, lang, code) => {
    return `<pre class="my-4 p-4 rounded-xl bg-zinc-950 text-zinc-100 font-mono text-xs overflow-x-auto border border-zinc-800"><code>${code.trim()}</code></pre>`
  })

  // Inline code `code`
  escaped = escaped.replace(/`([^`]+)`/g, '<code class="px-1.5 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800 font-mono text-xs text-indigo-600 dark:text-indigo-400 font-semibold">$1</code>')

  // Headings
  escaped = escaped.replace(/^### (.*$)/gim, '<h3 class="text-base font-bold mt-4 mb-2 text-zinc-900 dark:text-white">$1</h3>')
  escaped = escaped.replace(/^## (.*$)/gim, '<h2 class="text-lg font-bold mt-5 mb-2 text-zinc-900 dark:text-white border-b border-zinc-200 dark:border-zinc-800 pb-1">$1</h2>')
  escaped = escaped.replace(/^# (.*$)/gim, '<h1 class="text-xl font-extrabold mt-6 mb-3 text-zinc-900 dark:text-white">$1</h1>')

  // Blockquotes
  escaped = escaped.replace(/^\> (.*$)/gim, '<blockquote class="border-l-4 border-indigo-500 pl-3 my-2 text-zinc-600 dark:text-zinc-400 italic text-sm">$1</blockquote>')

  // Bold & Italic
  escaped = escaped.replace(/\*\*\*(.*?)\*\*\*/g, '<strong><em>$1</em></strong>')
  escaped = escaped.replace(/\*\*(.*?)\*\*/g, '<strong class="font-bold text-zinc-900 dark:text-white">$1</strong>')
  escaped = escaped.replace(/\*(.*?)\*/g, '<em class="italic">$1</em>')

  // Horizontal rules
  escaped = escaped.replace(/^---$/gim, '<hr class="my-6 border-zinc-200 dark:border-zinc-800" />')

  // Unordered lists
  escaped = escaped.replace(/^\s*[-*+]\s+(.*$)/gim, '<li class="ml-4 list-disc text-sm text-zinc-700 dark:text-zinc-300 my-0.5">$1</li>')

  // Checklists
  escaped = escaped.replace(/\[ \]\s+(.*)/g, '<input type="checkbox" disabled class="mr-2 rounded" /> $1')
  escaped = escaped.replace(/\[x\]\s+(.*)/gi, '<input type="checkbox" checked disabled class="mr-2 rounded text-indigo-600" /> $1')

  // Markdown links [text](url) (only http/https allowed for safety)
  escaped = escaped.replace(
    /\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g,
    '<a href="$2" target="_blank" rel="noopener noreferrer" class="text-indigo-600 dark:text-indigo-400 underline hover:opacity-80 font-medium">$1</a>'
  )

  // Markdown Tables (| a | b |)
  const lines = escaped.split('\n')
  const processedLines: string[] = []
  let inTable = false
  let tableRows: string[] = []

  for (let line of lines) {
    if (line.trim().startsWith('|') && line.trim().endsWith('|')) {
      inTable = true
      // Skip markdown table separator |---|---|
      if (line.includes('---')) continue

      const cells = line
        .split('|')
        .slice(1, -1)
        .map((c) => c.trim())

      const isHeader = tableRows.length === 0
      const tag = isHeader ? 'th' : 'td'
      const cellHtml = cells
        .map(
          (c) =>
            `<${tag} class="border border-zinc-200 dark:border-zinc-800 px-3 py-1.5 text-xs ${
              isHeader ? 'bg-zinc-100 dark:bg-zinc-800 font-bold' : ''
            }">${c}</${tag}>`
        )
        .join('')

      tableRows.push(`<tr>${cellHtml}</tr>`)
    } else {
      if (inTable) {
        processedLines.push(
          `<div class="my-4 overflow-x-auto"><table class="w-full border-collapse border border-zinc-200 dark:border-zinc-800 rounded-xl overflow-hidden text-left">${tableRows.join(
            ''
          )}</table></div>`
        )
        tableRows = []
        inTable = false
      }
      processedLines.push(line ? `<p class="my-1.5 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">${line}</p>` : '')
    }
  }

  if (inTable && tableRows.length > 0) {
    processedLines.push(
      `<div class="my-4 overflow-x-auto"><table class="w-full border-collapse border border-zinc-200 dark:border-zinc-800 rounded-xl overflow-hidden text-left">${tableRows.join(
        ''
      )}</table></div>`
    )
  }

  return processedLines.join('\n')
}
