import React, { useState, useEffect } from 'react'
import { CodeEditor } from '@/components/common/CodeEditor'
import { jsonToCsv } from '@/utils/csv'
import { Sheet, Sparkles, Download, FileCode } from 'lucide-react'
import { useToast } from '@/context/ToastContext'

const SAMPLE_JSON_DATA = `[
  {
    "id": 101,
    "name": "Sarah Connor",
    "email": "sarah@cyberdyne.io",
    "address": {
      "city": "Los Angeles",
      "country": "USA"
    },
    "role": "Security Lead",
    "active": true
  },
  {
    "id": 102,
    "name": "John Connor",
    "email": "john@resistance.net",
    "address": {
      "city": "San Francisco",
      "country": "USA"
    },
    "role": "General",
    "active": true
  }
]`

export const JsonCsvTool: React.FC = () => {
  const [jsonInput, setJsonInput] = useState<string>(SAMPLE_JSON_DATA)
  const [csvOutput, setCsvOutput] = useState<string>('')
  const [rowCount, setRowCount] = useState<number>(0)
  const [headers, setHeaders] = useState<string[]>([])
  const [error, setError] = useState<string | null>(null)
  const { showToast } = useToast()

  useEffect(() => {
    if (!jsonInput.trim()) {
      setCsvOutput('')
      setRowCount(0)
      setHeaders([])
      setError(null)
      return
    }

    const res = jsonToCsv(jsonInput)
    if (res.success && res.csv !== undefined) {
      setCsvOutput(res.csv)
      setRowCount(res.rowCount || 0)
      setHeaders(res.headers || [])
      setError(null)
    } else {
      setError(res.error || 'Failed to convert JSON to CSV')
    }
  }, [jsonInput])

  const handleDownload = () => {
    if (!csvOutput) return
    const blob = new Blob([csvOutput], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `data-${Date.now()}.csv`
    a.click()
    URL.revokeObjectURL(url)
    showToast('Downloaded CSV file', 'success')
  }

  return (
    <div className="space-y-6">
      {/* Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-xs">
        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              setJsonInput(SAMPLE_JSON_DATA)
              showToast('Loaded sample nested JSON', 'info')
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 hover:bg-zinc-100 text-zinc-700 dark:text-zinc-200 transition-colors"
          >
            <FileCode className="w-3.5 h-3.5" />
            <span>Load Sample JSON</span>
          </button>
        </div>

        {rowCount > 0 && (
          <div className="flex items-center gap-3 text-xs font-mono">
            <span className="text-zinc-500">
              {rowCount} row{rowCount === 1 ? '' : 's'} • {headers.length} columns
            </span>
            <button
              onClick={handleDownload}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white shadow-xs transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download .CSV</span>
            </button>
          </div>
        )}
      </div>

      {/* Editor Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <CodeEditor
          value={jsonInput}
          onChange={setJsonInput}
          label="JSON Input"
          language="json"
          placeholder="Paste JSON array of objects or single object..."
          minHeight="380px"
          error={error}
        />

        <CodeEditor
          value={csvOutput}
          readOnly
          label="CSV Output (RFC 4180)"
          language="csv"
          downloadFileName="export.csv"
          minHeight="380px"
        />
      </div>
    </div>
  )
}
