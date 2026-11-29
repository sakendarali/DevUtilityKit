import React, { useState } from 'react'
import { CodeEditor } from '@/components/common/CodeEditor'
import { analyzeCss } from '@/utils/css'
import { Palette, Sparkles, Minimize2, FileCode } from 'lucide-react'
import { useToast } from '@/context/ToastContext'

const SAMPLE_CSS = `/* DevUtilityKit Card Styles */
.dashboard-card {
  display: flex;
  flex-direction: column;
  padding: 1.5rem;
  background-color: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 1rem;
  transition: all 0.2s ease-in-out;
}

.dashboard-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
  border-color: #6366f1;
}

.dashboard-card .title {
  font-size: 1.125rem;
  font-weight: 700;
  color: #111827;
  margin-bottom: 0.5rem;
}`

export const CssFormatterTool: React.FC = () => {
  const [inputCss, setInputCss] = useState<string>(SAMPLE_CSS)
  const [indentSize, setIndentSize] = useState<number>(2)
  const { showToast } = useToast()

  const analysis = analyzeCss(inputCss, indentSize)

  const handleFormat = () => {
    setInputCss(analysis.formatted)
    showToast('Formatted CSS', 'success')
  }

  const handleMinify = () => {
    setInputCss(analysis.minified)
    showToast(`Minified CSS (Saved ${analysis.savingsPercent}%)`, 'success')
  }

  return (
    <div className="space-y-6">
      {/* Controls Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-xs">
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={handleFormat}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white shadow-xs transition-colors"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Format CSS</span>
          </button>

          <button
            onClick={handleMinify}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 hover:bg-zinc-100 text-zinc-700 dark:text-zinc-200 transition-colors"
          >
            <Minimize2 className="w-3.5 h-3.5" />
            <span>Minify CSS</span>
          </button>

          <div className="flex items-center gap-1 text-xs text-zinc-500 ml-2">
            <span>Indent:</span>
            <select
              value={indentSize}
              onChange={(e) => setIndentSize(parseInt(e.target.value, 10))}
              className="px-2 py-1 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-200 text-xs focus:outline-none"
            >
              <option value={2}>2 spaces</option>
              <option value={4}>4 spaces</option>
            </select>
          </div>
        </div>

        <div className="flex items-center gap-4">
          {analysis.originalSize > 0 && (
            <div className="flex items-center gap-2 text-xs font-mono text-zinc-500">
              <span>Original: {analysis.originalSize} B</span>
              <span>•</span>
              <span className="text-emerald-600 dark:text-emerald-400 font-bold">
                Minified: {analysis.minifiedSize} B (-{analysis.savingsPercent}%)
              </span>
            </div>
          )}

          <button
            onClick={() => {
              setInputCss(SAMPLE_CSS)
              showToast('Loaded sample CSS', 'info')
            }}
            className="text-xs text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1"
          >
            <FileCode className="w-3.5 h-3.5" />
            <span>Sample</span>
          </button>
        </div>
      </div>

      {/* Editor Component */}
      <CodeEditor
        value={inputCss}
        onChange={setInputCss}
        label="CSS Stylesheet"
        language="css"
        downloadFileName="styles.css"
        minHeight="420px"
      />
    </div>
  )
}
