import React, { useState } from 'react'
import { renderMarkdownToSafeHtml } from '@/utils/markdown'
import { CopyButton } from '@/components/common/CopyButton'
import { FileCode2, Eye, Columns, Download, Sparkles } from 'lucide-react'
import { useToast } from '@/context/ToastContext'

const SAMPLE_MARKDOWN = `# DevUtilityKit Platform

Welcome to **DevUtilityKit**, the privacy-first all-in-one developer workspace.

## Core Features

- [x] 100% Local Browser Execution
- [x] Zero Telemetry & Tracking
- [x] 21 Production-Grade Developer Tools
- [ ] Offline PWA Mode (Coming in v1.1)

### Performance & Security Metrics

| Utility | Local Crypto | Zero Server Upload |
| :--- | :---: | :---: |
| JSON Formatter | Yes | Yes |
| JWT Decoder | Yes | Yes |
| Hash Generator | Yes | Yes |
| REST API Tester | Yes | Direct Fetch |

### Code Example

\`\`\`typescript
import { formatJson } from 'devutilitykit'

const result = formatJson('{"foo":"bar"}')
console.log(result.formatted)
\`\`\`

> "Security is not a product, but a process." — Bruce Schneier
`

export const MarkdownPreviewTool: React.FC = () => {
  const [markdown, setMarkdown] = useState<string>(SAMPLE_MARKDOWN)
  const [viewMode, setViewMode] = useState<'split' | 'editor' | 'preview'>('split')
  const { showToast } = useToast()

  const safeHtml = renderMarkdownToSafeHtml(markdown)

  const handleDownloadMd = () => {
    const blob = new Blob([markdown], { type: 'text/markdown;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'document.md'
    a.click()
    URL.revokeObjectURL(url)
    showToast('Downloaded document.md', 'success')
  }

  return (
    <div className="space-y-6">
      {/* Controls Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-xs">
        <div className="flex items-center gap-1.5 p-1 rounded-xl bg-zinc-100 dark:bg-zinc-800 text-xs font-semibold">
          <button
            onClick={() => setViewMode('split')}
            className={`px-3 py-1.5 rounded-lg transition-all flex items-center gap-1.5 ${
              viewMode === 'split'
                ? 'bg-white dark:bg-zinc-700 text-indigo-600 dark:text-indigo-400 shadow-xs'
                : 'text-zinc-600 dark:text-zinc-400'
            }`}
          >
            <Columns className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Split View</span>
          </button>
          <button
            onClick={() => setViewMode('editor')}
            className={`px-3 py-1.5 rounded-lg transition-all flex items-center gap-1.5 ${
              viewMode === 'editor'
                ? 'bg-white dark:bg-zinc-700 text-indigo-600 dark:text-indigo-400 shadow-xs'
                : 'text-zinc-600 dark:text-zinc-400'
            }`}
          >
            <FileCode2 className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Editor Only</span>
          </button>
          <button
            onClick={() => setViewMode('preview')}
            className={`px-3 py-1.5 rounded-lg transition-all flex items-center gap-1.5 ${
              viewMode === 'preview'
                ? 'bg-white dark:bg-zinc-700 text-indigo-600 dark:text-indigo-400 shadow-xs'
                : 'text-zinc-600 dark:text-zinc-400'
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Preview Only</span>
          </button>
        </div>

        <div className="flex items-center gap-2">
          <CopyButton value={safeHtml} label="Copy HTML" />
          <button
            onClick={handleDownloadMd}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 hover:bg-zinc-100 text-zinc-700 dark:text-zinc-200 transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download .md</span>
          </button>
        </div>
      </div>

      {/* Editor & Preview Panes */}
      <div
        className={`grid gap-4 ${
          viewMode === 'split'
            ? 'grid-cols-1 lg:grid-cols-2'
            : 'grid-cols-1'
        }`}
      >
        {/* Editor Pane */}
        {(viewMode === 'split' || viewMode === 'editor') && (
          <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 overflow-hidden shadow-xs flex flex-col">
            <div className="px-4 py-2.5 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950/60 flex items-center justify-between text-xs font-semibold uppercase text-zinc-500 font-mono">
              <span>Markdown Source</span>
              <span>{markdown.length} chars</span>
            </div>
            <textarea
              value={markdown}
              onChange={(e) => setMarkdown(e.target.value)}
              placeholder="Write Markdown here..."
              rows={20}
              className="w-full p-4 font-mono text-xs sm:text-sm bg-transparent text-zinc-900 dark:text-zinc-100 focus:outline-none resize-y leading-relaxed"
            />
          </div>
        )}

        {/* Live Preview Pane */}
        {(viewMode === 'split' || viewMode === 'preview') && (
          <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 overflow-hidden shadow-xs flex flex-col">
            <div className="px-4 py-2.5 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950/60 flex items-center justify-between text-xs font-semibold uppercase text-zinc-500 font-mono">
              <span className="flex items-center gap-1.5">
                <Eye className="w-3.5 h-3.5 text-indigo-500" />
                <span>Sanitized Preview</span>
              </span>
              <span className="text-emerald-500 text-[11px] font-mono">XSS Safe</span>
            </div>

            <div
              className="p-5 overflow-y-auto max-h-[600px] prose dark:prose-invert prose-indigo max-w-none text-zinc-900 dark:text-zinc-100"
              dangerouslySetInnerHTML={{ __html: safeHtml }}
            />
          </div>
        )}
      </div>
    </div>
  )
}
