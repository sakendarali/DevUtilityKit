import React, { useState } from 'react'
import { CodeEditor } from '@/components/common/CodeEditor'
import { formatJson, minifyJson, validateJson } from '@/utils/json'
import { CheckCircle2, AlertCircle, Sparkles, Minimize2, FileCode, Check } from 'lucide-react'
import { useToast } from '@/context/ToastContext'

const SAMPLE_JSON = `{
  "platform": "DevUtilityKit",
  "version": "1.0.0",
  "secure": true,
  "features": [
    "Format JSON",
    "Minify JSON",
    "Validate Syntax",
    "Local Execution"
  ],
  "stats": {
    "tools": 21,
    "cloudTelemetry": false
  }
}`

export const JsonFormatterTool: React.FC = () => {
  const [input, setInput] = useState(SAMPLE_JSON)
  const [indentSize, setIndentSize] = useState<number>(2)
  const [error, setError] = useState<string | null>(null)
  const { showToast } = useToast()

  const handleFormat = (spaces: number = indentSize) => {
    const res = formatJson(input, spaces)
    if (res.success && res.formatted !== undefined) {
      setInput(res.formatted)
      setError(null)
      showToast('JSON formatted successfully', 'success')
    } else {
      setError(res.error || 'Syntax error')
      showToast('Invalid JSON syntax', 'error')
    }
  }

  const handleMinify = () => {
    const res = minifyJson(input)
    if (res.success && res.formatted !== undefined) {
      setInput(res.formatted)
      setError(null)
      showToast('JSON minified', 'success')
    } else {
      setError(res.error || 'Syntax error')
      showToast('Invalid JSON syntax', 'error')
    }
  }

  const handleValidate = () => {
    const res = validateJson(input)
    if (res.isValid) {
      setError(null)
      showToast('Valid JSON! No syntax errors.', 'success')
    } else {
      setError(res.error || 'Invalid JSON syntax')
      showToast('Invalid JSON: ' + res.error, 'error')
    }
  }

  const handleLoadSample = () => {
    setInput(SAMPLE_JSON)
    setError(null)
    showToast('Sample JSON loaded', 'info')
  }

  const validation = validateJson(input)

  return (
    <div className="space-y-4">
      {/* Action Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-xs">
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => handleFormat(indentSize)}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white shadow-xs transition-colors"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Format JSON</span>
          </button>

          <button
            onClick={handleMinify}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-750 text-zinc-700 dark:text-zinc-200 transition-colors"
          >
            <Minimize2 className="w-3.5 h-3.5" />
            <span>Minify</span>
          </button>

          <button
            onClick={handleValidate}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-750 text-zinc-700 dark:text-zinc-200 transition-colors"
          >
            <Check className="w-3.5 h-3.5 text-emerald-500" />
            <span>Validate</span>
          </button>

          {/* Indent selector */}
          <div className="flex items-center gap-1 text-xs text-zinc-500 ml-2">
            <span>Indent:</span>
            <select
              value={indentSize}
              onChange={(e) => {
                const sz = parseInt(e.target.value, 10)
                setIndentSize(sz)
                handleFormat(sz)
              }}
              className="px-2 py-1 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-200 text-xs focus:outline-none"
            >
              <option value={2}>2 spaces</option>
              <option value={4}>4 spaces</option>
            </select>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleLoadSample}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-xl text-zinc-600 dark:text-zinc-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
          >
            <FileCode className="w-3.5 h-3.5" />
            <span>Load Sample</span>
          </button>

          {input.trim() && (
            <div
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${
                validation.isValid
                  ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20'
                  : 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20'
              }`}
            >
              {validation.isValid ? (
                <>
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Valid JSON</span>
                </>
              ) : (
                <>
                  <AlertCircle className="w-3.5 h-3.5" />
                  <span>Syntax Error</span>
                </>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Editor component */}
      <CodeEditor
        value={input}
        onChange={(val) => {
          setInput(val)
          setError(null)
        }}
        label="JSON Document"
        language="json"
        downloadFileName="document.json"
        minHeight="420px"
        error={error}
      />
    </div>
  )
}
