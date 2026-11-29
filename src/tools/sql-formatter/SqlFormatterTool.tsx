import React, { useState } from 'react'
import { CodeEditor } from '@/components/common/CodeEditor'
import { formatSql } from '@/utils/sql'
import { Database, Sparkles, FileCode } from 'lucide-react'
import { useToast } from '@/context/ToastContext'

const SAMPLE_SQL = `select u.id, u.username, u.email, count(o.id) as total_orders, sum(o.amount) as total_spent from users u left join orders o on u.id = o.user_id where u.active = true and u.created_at >= '2024-01-01' group by u.id, u.username, u.email having count(o.id) > 5 order by total_spent desc limit 50;`

export const SqlFormatterTool: React.FC = () => {
  const [sqlInput, setSqlInput] = useState<string>(SAMPLE_SQL)
  const [indentSpaces, setIndentSpaces] = useState<number>(2)
  const { showToast } = useToast()

  const handleFormat = () => {
    const formatted = formatSql(sqlInput, indentSpaces)
    setSqlInput(formatted)
    showToast('Formatted SQL query', 'success')
  }

  return (
    <div className="space-y-6">
      {/* Action Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-xs">
        <div className="flex items-center gap-2">
          <button
            onClick={handleFormat}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white shadow-xs transition-colors"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Format SQL</span>
          </button>

          <div className="flex items-center gap-1 text-xs text-zinc-500 ml-2">
            <span>Indent:</span>
            <select
              value={indentSpaces}
              onChange={(e) => setIndentSpaces(parseInt(e.target.value, 10))}
              className="px-2 py-1 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-200 text-xs focus:outline-none"
            >
              <option value={2}>2 spaces</option>
              <option value={4}>4 spaces</option>
            </select>
          </div>
        </div>

        <button
          onClick={() => {
            setSqlInput(SAMPLE_SQL)
            showToast('Loaded sample SQL query', 'info')
          }}
          className="text-xs text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1"
        >
          <FileCode className="w-3.5 h-3.5" />
          <span>Load Sample Query</span>
        </button>
      </div>

      {/* SQL Editor */}
      <CodeEditor
        value={sqlInput}
        onChange={setSqlInput}
        label="SQL Statement"
        language="sql"
        downloadFileName="query.sql"
        minHeight="420px"
      />
    </div>
  )
}
