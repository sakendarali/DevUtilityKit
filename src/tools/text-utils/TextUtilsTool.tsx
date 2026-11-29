import React, { useState } from 'react'
import { CodeEditor } from '@/components/common/CodeEditor'
import { computeTextStats, removeExtraSpaces, removeDuplicateLines } from '@/utils/text'
import { CopyButton } from '@/components/common/CopyButton'
import { FileText, Sparkles, Filter, ArrowDownAZ, ArrowUpZA, RotateCcw, Clock } from 'lucide-react'
import { useToast } from '@/context/ToastContext'

const SAMPLE_TEXT = `DevUtilityKit is an all-in-one developer tools suite.
Built with modern technologies like React, TypeScript, and Tailwind CSS.
Fast, private, and 100% running locally in your browser.

DevUtilityKit is an all-in-one developer tools suite.
All processing happens client-side without cloud tracking.`

export const TextUtilsTool: React.FC = () => {
  const [text, setText] = useState<string>(SAMPLE_TEXT)
  const { showToast } = useToast()

  const stats = computeTextStats(text)

  const handleRemoveSpaces = () => {
    const updated = removeExtraSpaces(text)
    setText(updated)
    showToast('Removed extra spaces and blank lines', 'success')
  }

  const handleRemoveDuplicates = () => {
    const updated = removeDuplicateLines(text, true)
    setText(updated)
    showToast('Removed duplicate lines', 'success')
  }

  const handleSortAZ = () => {
    const lines = text.split(/\r?\n/)
    lines.sort((a, b) => a.localeCompare(b))
    setText(lines.join('\n'))
    showToast('Sorted lines A-Z', 'success')
  }

  const handleSortZA = () => {
    const lines = text.split(/\r?\n/)
    lines.sort((a, b) => b.localeCompare(a))
    setText(lines.join('\n'))
    showToast('Sorted lines Z-A', 'success')
  }

  const handleReverseText = () => {
    setText(text.split('').reverse().join(''))
    showToast('Reversed characters', 'info')
  }

  return (
    <div className="space-y-6">
      {/* Statistics Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        <div className="p-3.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-center">
          <span className="text-[11px] font-mono uppercase text-zinc-400 block mb-0.5">Characters</span>
          <span className="text-xl font-bold font-mono text-zinc-900 dark:text-white">
            {stats.characters.toLocaleString()}
          </span>
        </div>

        <div className="p-3.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-center">
          <span className="text-[11px] font-mono uppercase text-zinc-400 block mb-0.5">No Spaces</span>
          <span className="text-xl font-bold font-mono text-zinc-900 dark:text-white">
            {stats.charactersNoSpaces.toLocaleString()}
          </span>
        </div>

        <div className="p-3.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-center">
          <span className="text-[11px] font-mono uppercase text-zinc-400 block mb-0.5">Words</span>
          <span className="text-xl font-bold font-mono text-zinc-900 dark:text-white">
            {stats.words.toLocaleString()}
          </span>
        </div>

        <div className="p-3.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-center">
          <span className="text-[11px] font-mono uppercase text-zinc-400 block mb-0.5">Lines</span>
          <span className="text-xl font-bold font-mono text-zinc-900 dark:text-white">
            {stats.lines.toLocaleString()}
          </span>
        </div>

        <div className="p-3.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-center">
          <span className="text-[11px] font-mono uppercase text-zinc-400 block mb-0.5">Paragraphs</span>
          <span className="text-xl font-bold font-mono text-zinc-900 dark:text-white">
            {stats.paragraphs.toLocaleString()}
          </span>
        </div>

        <div className="p-3.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-center">
          <span className="text-[11px] font-mono uppercase text-zinc-400 block mb-0.5">Read Time</span>
          <span className="text-base font-bold font-mono text-emerald-600 dark:text-emerald-400 flex items-center justify-center gap-1">
            <Clock className="w-3.5 h-3.5" />
            {stats.readingTimeMinutes} min
          </span>
        </div>
      </div>

      {/* Action Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-xs">
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={handleRemoveSpaces}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 hover:bg-zinc-100 text-zinc-700 dark:text-zinc-200 transition-colors"
          >
            <Sparkles className="w-3.5 h-3.5 text-indigo-500" />
            <span>Trim & Remove Extra Spaces</span>
          </button>

          <button
            onClick={handleRemoveDuplicates}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 hover:bg-zinc-100 text-zinc-700 dark:text-zinc-200 transition-colors"
          >
            <Filter className="w-3.5 h-3.5 text-amber-500" />
            <span>Remove Duplicate Lines</span>
          </button>

          <button
            onClick={handleSortAZ}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 hover:bg-zinc-100 text-zinc-700 dark:text-zinc-200 transition-colors"
          >
            <ArrowDownAZ className="w-3.5 h-3.5" />
            <span>Sort A-Z</span>
          </button>

          <button
            onClick={handleSortZA}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 hover:bg-zinc-100 text-zinc-700 dark:text-zinc-200 transition-colors"
          >
            <ArrowUpZA className="w-3.5 h-3.5" />
            <span>Sort Z-A</span>
          </button>

          <button
            onClick={handleReverseText}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 hover:bg-zinc-100 text-zinc-700 dark:text-zinc-200 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reverse Text</span>
          </button>
        </div>

        <button
          onClick={() => setText(SAMPLE_TEXT)}
          className="text-xs text-zinc-500 hover:text-indigo-600 transition-colors"
        >
          Reset Sample
        </button>
      </div>

      {/* Editor */}
      <CodeEditor
        value={text}
        onChange={setText}
        label="Text Content"
        placeholder="Type or paste your text here..."
        minHeight="360px"
        downloadFileName="text-utils.txt"
      />
    </div>
  )
}
