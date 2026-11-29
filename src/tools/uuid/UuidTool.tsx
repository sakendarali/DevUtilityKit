import React, { useState, useEffect } from 'react'
import { generateMultipleUuids, isValidUuid, formatUuid, generateUuidV4 } from '@/utils/uuid'
import { CopyButton } from '@/components/common/CopyButton'
import { RefreshCw, Download, CheckCircle2, AlertCircle, Sparkles } from 'lucide-react'
import { useToast } from '@/context/ToastContext'

export const UuidTool: React.FC = () => {
  const [count, setCount] = useState<number>(5)
  const [uppercase, setUppercase] = useState<boolean>(false)
  const [removeHyphens, setRemoveHyphens] = useState<boolean>(false)
  const [wrapInBraces, setWrapInBraces] = useState<boolean>(false)
  const [uuids, setUuids] = useState<string[]>([])
  const [validateInput, setValidateInput] = useState<string>('')
  const { showToast } = useToast()

  const handleGenerate = () => {
    const list = generateMultipleUuids(count, { uppercase, removeHyphens, wrapInBraces })
    setUuids(list)
    showToast(`Generated ${list.length} UUID${list.length > 1 ? 's' : ''}`, 'success')
  }

  useEffect(() => {
    handleGenerate()
  }, [count, uppercase, removeHyphens, wrapInBraces])

  const handleDownloadAll = () => {
    const blob = new Blob([uuids.join('\n')], { type: 'text/plain;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `uuids-${Date.now()}.txt`
    a.click()
    URL.revokeObjectURL(url)
    showToast('Downloaded UUID list', 'success')
  }

  const isValidationValid = validateInput.trim() ? isValidUuid(validateInput) : null

  return (
    <div className="space-y-6">
      {/* Controls Bar */}
      <div className="p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={handleGenerate}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white shadow-xs transition-colors"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Regenerate</span>
            </button>

            {/* Quantity */}
            <div className="flex items-center gap-2 text-xs text-zinc-600 dark:text-zinc-300">
              <span>Count:</span>
              <div className="flex items-center rounded-xl bg-zinc-100 dark:bg-zinc-800 p-1">
                {[1, 5, 10, 25, 50].map((num) => (
                  <button
                    key={num}
                    onClick={() => setCount(num)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-mono font-medium transition-all ${
                      count === num
                        ? 'bg-white dark:bg-zinc-700 text-indigo-600 dark:text-indigo-400 shadow-xs'
                        : 'text-zinc-500 hover:text-zinc-900 dark:hover:text-white'
                    }`}
                  >
                    {num}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <CopyButton value={uuids.join('\n')} label="Copy All" />
            <button
              onClick={handleDownloadAll}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-750 text-zinc-700 dark:text-zinc-200 transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download</span>
            </button>
          </div>
        </div>

        {/* Options Checkboxes */}
        <div className="flex flex-wrap items-center gap-6 pt-3 border-t border-zinc-100 dark:border-zinc-800/80 text-xs">
          <label className="flex items-center gap-2 cursor-pointer text-zinc-700 dark:text-zinc-300">
            <input
              type="checkbox"
              checked={uppercase}
              onChange={(e) => setUppercase(e.target.checked)}
              className="rounded border-zinc-300 text-indigo-600 focus:ring-indigo-500"
            />
            <span>UPPERCASE</span>
          </label>

          <label className="flex items-center gap-2 cursor-pointer text-zinc-700 dark:text-zinc-300">
            <input
              type="checkbox"
              checked={removeHyphens}
              onChange={(e) => setRemoveHyphens(e.target.checked)}
              className="rounded border-zinc-300 text-indigo-600 focus:ring-indigo-500"
            />
            <span>No Hyphens</span>
          </label>

          <label className="flex items-center gap-2 cursor-pointer text-zinc-700 dark:text-zinc-300">
            <input
              type="checkbox"
              checked={wrapInBraces}
              onChange={(e) => setWrapInBraces(e.target.checked)}
              className="rounded border-zinc-300 text-indigo-600 focus:ring-indigo-500"
            />
            <span>Wrap in Braces {'{...}'}</span>
          </label>
        </div>
      </div>

      {/* Generated UUID List */}
      <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 overflow-hidden shadow-xs">
        <div className="px-4 py-3 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950/50 flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500 font-mono">
            Generated UUID v4 ({uuids.length})
          </span>
          <span className="text-[11px] text-zinc-400 font-mono">RFC 4122 Standard</span>
        </div>

        <div className="divide-y divide-zinc-100 dark:divide-zinc-800/60 max-h-[480px] overflow-y-auto">
          {uuids.map((id, index) => (
            <div
              key={index}
              className="flex items-center justify-between px-4 py-3 hover:bg-zinc-50 dark:hover:bg-zinc-850/60 transition-colors group"
            >
              <div className="flex items-center gap-3">
                <span className="text-xs font-mono text-zinc-400 w-6">#{index + 1}</span>
                <span className="font-mono text-sm text-zinc-900 dark:text-zinc-100 select-all">
                  {id}
                </span>
              </div>
              <CopyButton value={id} label="Copy" className="opacity-80 group-hover:opacity-100" />
            </div>
          ))}
        </div>
      </div>

      {/* UUID Validator Utility Box */}
      <div className="p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 space-y-3">
        <h3 className="text-sm font-bold text-zinc-900 dark:text-white flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-indigo-500" />
          <span>UUID Validator</span>
        </h3>
        <p className="text-xs text-zinc-500">
          Paste any string below to verify if it conforms to a valid RFC 4122 UUID specification.
        </p>
        <div className="flex flex-col sm:flex-row gap-2">
          <input
            type="text"
            value={validateInput}
            onChange={(e) => setValidateInput(e.target.value)}
            placeholder="e.g. 550e8400-e29b-41d4-a716-446655440000"
            className="flex-1 px-3.5 py-2 text-xs sm:text-sm font-mono rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 focus:outline-none"
          />
          {isValidationValid !== null && (
            <div
              className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold shrink-0 border ${
                isValidationValid
                  ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20'
                  : 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20'
              }`}
            >
              {isValidationValid ? (
                <>
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Valid UUID Format</span>
                </>
              ) : (
                <>
                  <AlertCircle className="w-4 h-4" />
                  <span>Invalid UUID Format</span>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
