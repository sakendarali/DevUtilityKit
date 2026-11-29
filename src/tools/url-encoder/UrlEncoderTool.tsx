import React, { useState, useEffect } from 'react'
import { CodeEditor } from '@/components/common/CodeEditor'
import { encodeUrl, decodeUrl, parseQueryString, QueryParam } from '@/utils/url'
import { CopyButton } from '@/components/common/CopyButton'
import { Link2, ArrowLeftRight, Plus, Trash2 } from 'lucide-react'
import { useToast } from '@/context/ToastContext'

export const UrlEncoderTool: React.FC = () => {
  const [mode, setMode] = useState<'encode' | 'decode'>('encode')
  const [encodeType, setEncodeType] = useState<'component' | 'full'>('component')
  const [inputText, setInputText] = useState('https://example.com/search?query=hello world&category=dev tools&tag=#trending')
  const [outputText, setOutputText] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [queryParams, setQueryParams] = useState<QueryParam[]>([])
  const { showToast } = useToast()

  useEffect(() => {
    if (!inputText) {
      setOutputText('')
      setError(null)
      setQueryParams([])
      return
    }

    if (mode === 'encode') {
      const encoded = encodeUrl(inputText, encodeType)
      setOutputText(encoded)
      setError(null)
    } else {
      const res = decodeUrl(inputText)
      if (res.success) {
        setOutputText(res.result)
        setError(null)
      } else {
        setOutputText(res.result)
        setError(res.error || 'Failed to decode URL')
      }
    }

    // Attempt query param parse
    if (inputText.includes('?')) {
      const q = inputText.split('?')[1]
      setQueryParams(parseQueryString(q))
    } else if (inputText.includes('&') || inputText.includes('=')) {
      setQueryParams(parseQueryString(inputText))
    } else {
      setQueryParams([])
    }
  }, [inputText, mode, encodeType])

  const handleSwap = () => {
    setMode((prev) => (prev === 'encode' ? 'decode' : 'encode'))
    setInputText(outputText)
  }

  const handleUpdateParam = (index: number, field: 'key' | 'value', val: string) => {
    const updated = [...queryParams]
    updated[index][field] = val
    setQueryParams(updated)

    // Reconstruct query into input text if applicable
    if (inputText.includes('?')) {
      const base = inputText.split('?')[0]
      const newQuery = updated.map((p) => `${encodeURIComponent(p.key)}=${encodeURIComponent(p.value)}`).join('&')
      setInputText(newQuery ? `${base}?${newQuery}` : base)
    }
  }

  const handleAddParam = () => {
    const updated = [...queryParams, { key: 'param', value: 'value' }]
    setQueryParams(updated)
    if (inputText.includes('?')) {
      const base = inputText.split('?')[0]
      const newQuery = updated.map((p) => `${encodeURIComponent(p.key)}=${encodeURIComponent(p.value)}`).join('&')
      setInputText(`${base}?${newQuery}`)
    } else {
      setInputText(inputText + (inputText ? '?param=value' : 'param=value'))
    }
    showToast('Added query parameter', 'info')
  }

  const handleRemoveParam = (index: number) => {
    const updated = queryParams.filter((_, i) => i !== index)
    setQueryParams(updated)
    if (inputText.includes('?')) {
      const base = inputText.split('?')[0]
      const newQuery = updated.map((p) => `${encodeURIComponent(p.key)}=${encodeURIComponent(p.value)}`).join('&')
      setInputText(newQuery ? `${base}?${newQuery}` : base)
    }
  }

  return (
    <div className="space-y-6">
      {/* Controls Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-xs">
        <div className="flex items-center gap-1.5 p-1 rounded-xl bg-zinc-100 dark:bg-zinc-800 text-xs font-semibold">
          <button
            onClick={() => setMode('encode')}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              mode === 'encode'
                ? 'bg-white dark:bg-zinc-700 text-indigo-600 dark:text-indigo-400 shadow-xs'
                : 'text-zinc-600 dark:text-zinc-400'
            }`}
          >
            URL Encode
          </button>
          <button
            onClick={() => setMode('decode')}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              mode === 'decode'
                ? 'bg-white dark:bg-zinc-700 text-indigo-600 dark:text-indigo-400 shadow-xs'
                : 'text-zinc-600 dark:text-zinc-400'
            }`}
          >
            URL Decode
          </button>
        </div>

        {mode === 'encode' && (
          <div className="flex items-center gap-2 text-xs">
            <span className="text-zinc-500">Method:</span>
            <select
              value={encodeType}
              onChange={(e) => setEncodeType(e.target.value as any)}
              className="px-2.5 py-1 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-200 focus:outline-none"
            >
              <option value="component">encodeURIComponent (Standard Component)</option>
              <option value="full">encodeURI (Preserves Full URI Delimiters)</option>
            </select>
          </div>
        )}

        <div className="flex items-center gap-2">
          <button
            onClick={handleSwap}
            disabled={!outputText}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 hover:bg-zinc-100 disabled:opacity-40 transition-colors"
          >
            <ArrowLeftRight className="w-3.5 h-3.5 text-indigo-500" />
            <span>Swap</span>
          </button>
        </div>
      </div>

      {/* Editor row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <CodeEditor
          value={inputText}
          onChange={setInputText}
          label={mode === 'encode' ? 'Raw URL or Component' : 'Encoded URL Input'}
          placeholder="Paste URL or query string..."
          minHeight="240px"
        />

        <CodeEditor
          value={outputText}
          readOnly
          label={mode === 'encode' ? 'Encoded Output' : 'Decoded Result'}
          placeholder="Output will appear here..."
          minHeight="240px"
          error={error}
        />
      </div>

      {/* Query Parameters Table */}
      {queryParams.length > 0 && (
        <div className="p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Link2 className="w-4 h-4 text-indigo-500" />
              <h3 className="text-sm font-bold text-zinc-900 dark:text-white">
                Parsed Query Parameters ({queryParams.length})
              </h3>
            </div>
            <button
              onClick={handleAddParam}
              className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold rounded-lg bg-indigo-600 text-white hover:bg-indigo-500 transition-colors"
            >
              <Plus className="w-3 h-3" />
              <span>Add Param</span>
            </button>
          </div>

          <div className="divide-y divide-zinc-100 dark:divide-zinc-800 border border-zinc-200 dark:border-zinc-800 rounded-xl overflow-hidden">
            {queryParams.map((param, idx) => (
              <div key={idx} className="flex items-center gap-2 p-2.5 bg-zinc-50/50 dark:bg-zinc-900/50">
                <input
                  type="text"
                  value={param.key}
                  onChange={(e) => handleUpdateParam(idx, 'key', e.target.value)}
                  placeholder="Key"
                  className="w-1/3 px-2.5 py-1.5 text-xs font-mono rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100"
                />
                <span className="text-zinc-400 font-mono">=</span>
                <input
                  type="text"
                  value={param.value}
                  onChange={(e) => handleUpdateParam(idx, 'value', e.target.value)}
                  placeholder="Value"
                  className="flex-1 px-2.5 py-1.5 text-xs font-mono rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100"
                />
                <button
                  onClick={() => handleRemoveParam(idx)}
                  className="p-1.5 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/30 rounded-lg transition-colors"
                  title="Remove parameter"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
