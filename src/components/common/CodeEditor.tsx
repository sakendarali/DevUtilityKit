import React, { useRef } from 'react'
import { CopyButton } from './CopyButton'
import { Download, Trash2, ArrowUpDown } from 'lucide-react'
import { useToast } from '@/context/ToastContext'

interface CodeEditorProps {
  value: string
  onChange?: (val: string) => void
  placeholder?: string
  readOnly?: boolean
  label?: string
  language?: string
  downloadFileName?: string
  actions?: React.ReactNode
  minHeight?: string
  className?: string
  error?: string | null
}

export const CodeEditor: React.FC<CodeEditorProps> = ({
  value,
  onChange,
  placeholder = 'Enter or paste code here...',
  readOnly = false,
  label,
  language = 'text',
  downloadFileName = 'output.txt',
  actions,
  minHeight = '280px',
  className = '',
  error,
}) => {
  const { showToast } = useToast()
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  const handleDownload = () => {
    if (!value) return
    const blob = new Blob([value], { type: 'text/plain;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = downloadFileName
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
    showToast(`Downloaded ${downloadFileName}`, 'success')
  }

  const handleClear = () => {
    if (onChange) {
      onChange('')
      showToast('Cleared input', 'info')
    }
  }

  const lineCount = value ? value.split('\n').length : 0
  const charCount = value ? value.length : 0

  return (
    <div
      className={`flex flex-col rounded-xl border transition-all ${
        error
          ? 'border-rose-500/50 dark:border-rose-500/50'
          : 'border-zinc-200 dark:border-zinc-800'
      } bg-white dark:bg-zinc-900 overflow-hidden shadow-sm ${className}`}
    >
      {/* Header bar */}
      <div className="flex items-center justify-between px-3.5 py-2 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950/60">
        <div className="flex items-center gap-2">
          {label && (
            <span className="text-xs font-semibold text-zinc-700 dark:text-zinc-200 tracking-wide uppercase">
              {label}
            </span>
          )}
          {language && (
            <span className="text-[10px] px-1.5 py-0.5 rounded bg-zinc-200/60 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 font-mono">
              {language}
            </span>
          )}
        </div>

        <div className="flex items-center gap-1.5">
          {actions}
          <CopyButton value={value} />
          <button
            onClick={handleDownload}
            disabled={!value}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium rounded-lg text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200/70 dark:hover:bg-zinc-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            title="Download file"
          >
            <Download className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Download</span>
          </button>
          {!readOnly && onChange && (
            <button
              onClick={handleClear}
              disabled={!value}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium rounded-lg text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              title="Clear text"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Clear</span>
            </button>
          )}
        </div>
      </div>

      {/* Editor Body */}
      <div className="relative flex flex-1 overflow-hidden" style={{ minHeight }}>
        <textarea
          ref={textareaRef}
          value={value}
          onChange={(e) => onChange && onChange(e.target.value)}
          placeholder={placeholder}
          readOnly={readOnly}
          spellCheck={false}
          className={`w-full p-3.5 font-mono text-xs sm:text-sm bg-transparent text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 dark:placeholder-zinc-600 focus:outline-none resize-y leading-relaxed font-normal selection:bg-indigo-500/20 ${
            readOnly ? 'cursor-default' : ''
          }`}
          style={{ minHeight }}
        />
      </div>

      {/* Error banner if present */}
      {error && (
        <div className="px-3 py-2 bg-rose-500/10 border-t border-rose-500/20 text-rose-600 dark:text-rose-400 text-xs font-mono flex items-start gap-2">
          <span className="font-bold">Error:</span>
          <span>{error}</span>
        </div>
      )}

      {/* Footer statistics */}
      <div className="flex items-center justify-between px-3.5 py-1.5 border-t border-zinc-200 dark:border-zinc-850 bg-zinc-50/50 dark:bg-zinc-950/40 text-[11px] text-zinc-500 font-mono">
        <div className="flex items-center gap-3">
          <span>{lineCount} lines</span>
          <span>•</span>
          <span>{charCount.toLocaleString()} chars</span>
        </div>
        <div className="flex items-center gap-2">
          {readOnly ? (
            <span className="text-zinc-400 dark:text-zinc-500">Read-only</span>
          ) : (
            <span className="text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block animate-pulse"></span>
              Live Edit
            </span>
          )}
        </div>
      </div>
    </div>
  )
}
