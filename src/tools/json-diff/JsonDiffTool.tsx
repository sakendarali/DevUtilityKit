import React, { useState } from 'react'
import { CodeEditor } from '@/components/common/CodeEditor'
import { compareJson, DiffItem } from '@/utils/diff'
import { GitCompare, Plus, Minus, RefreshCw, FileCode } from 'lucide-react'
import { useToast } from '@/context/ToastContext'

const SAMPLE_LEFT = `{
  "name": "DevUtilityKit",
  "version": "1.0.0",
  "status": "beta",
  "features": [
    "JSON Formatter",
    "Base64",
    "UUID"
  ],
  "settings": {
    "theme": "dark",
    "telemetry": false
  }
}`

const SAMPLE_RIGHT = `{
  "name": "DevUtilityKit",
  "version": "1.1.0",
  "status": "stable",
  "features": [
    "JSON Formatter",
    "Base64",
    "UUID",
    "REST API Tester"
  ],
  "settings": {
    "theme": "dark",
    "telemetry": false,
    "offlineMode": true
  },
  "author": "Open Source Community"
}`

export const JsonDiffTool: React.FC = () => {
  const [leftJson, setLeftJson] = useState<string>(SAMPLE_LEFT)
  const [rightJson, setRightJson] = useState<string>(SAMPLE_RIGHT)
  const { showToast } = useToast()

  const diffResult = compareJson(leftJson, rightJson)

  const handleLoadSample = () => {
    setLeftJson(SAMPLE_LEFT)
    setRightJson(SAMPLE_RIGHT)
    showToast('Loaded sample JSON comparison', 'info')
  }

  return (
    <div className="space-y-6">
      {/* Action and Summary Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-xs">
        <div className="flex items-center gap-3">
          <button
            onClick={handleLoadSample}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 hover:bg-zinc-100 text-zinc-700 dark:text-zinc-200 transition-colors"
          >
            <FileCode className="w-3.5 h-3.5" />
            <span>Load Sample Diff</span>
          </button>
        </div>

        {diffResult.isValid && (
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold font-mono bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
              <Plus className="w-3 h-3" />
              <span>{diffResult.addedCount} Added</span>
            </span>

            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold font-mono bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20">
              <Minus className="w-3 h-3" />
              <span>{diffResult.removedCount} Removed</span>
            </span>

            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold font-mono bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20">
              <RefreshCw className="w-3 h-3" />
              <span>{diffResult.changedCount} Modified</span>
            </span>
          </div>
        )}
      </div>

      {/* Side-by-side Editors */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <CodeEditor
          value={leftJson}
          onChange={setLeftJson}
          label="Original JSON (Left)"
          language="json"
          minHeight="320px"
        />

        <CodeEditor
          value={rightJson}
          onChange={setRightJson}
          label="Modified JSON (Right)"
          language="json"
          minHeight="320px"
        />
      </div>

      {/* Difference Results Table */}
      {diffResult.isValid && (
        <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 overflow-hidden shadow-xs">
          <div className="px-5 py-3 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950/50 flex items-center justify-between">
            <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-300 font-mono">
              Differences Detected ({diffResult.differences.length})
            </h3>
          </div>

          {diffResult.differences.length === 0 ? (
            <div className="p-8 text-center text-zinc-500 text-xs font-mono">
              Both JSON documents are identical. No differences found.
            </div>
          ) : (
            <div className="divide-y divide-zinc-100 dark:divide-zinc-800 max-h-[350px] overflow-y-auto">
              {diffResult.differences.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between p-3.5 hover:bg-zinc-50 dark:hover:bg-zinc-850/50 text-xs font-mono"
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                        item.type === 'added'
                          ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20'
                          : item.type === 'removed'
                          ? 'bg-rose-500/10 text-rose-500 border border-rose-500/20'
                          : 'bg-amber-500/10 text-amber-500 border border-amber-500/20'
                      }`}
                    >
                      {item.type}
                    </span>
                    <span className="font-semibold text-zinc-900 dark:text-white">{item.path}</span>
                  </div>

                  <div className="text-right flex items-center gap-2">
                    {item.type === 'changed' && (
                      <span className="text-zinc-400">
                        <span className="line-through text-rose-400">
                          {JSON.stringify(item.oldValue)}
                        </span>{' '}
                        →{' '}
                        <span className="text-emerald-400">
                          {JSON.stringify(item.newValue)}
                        </span>
                      </span>
                    )}
                    {item.type === 'added' && (
                      <span className="text-emerald-500">
                        +{JSON.stringify(item.newValue)}
                      </span>
                    )}
                    {item.type === 'removed' && (
                      <span className="text-rose-500">
                        -{JSON.stringify(item.oldValue)}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {diffResult.error && (
        <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-600 dark:text-rose-400 text-xs font-mono">
          {diffResult.error}
        </div>
      )}
    </div>
  )
}
