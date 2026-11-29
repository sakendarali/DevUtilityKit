import React, { useState } from 'react'
import { parseFullUrl } from '@/utils/url'
import { CopyButton } from '@/components/common/CopyButton'
import { Globe2, Lock, ShieldCheck, Link2 } from 'lucide-react'

const SAMPLE_URL = 'https://api.example.com:8443/v1/users/search?role=engineer&active=true&sort=desc#results-anchor'

export const UrlParserTool: React.FC = () => {
  const [urlInput, setUrlInput] = useState<string>(SAMPLE_URL)
  const parsed = parseFullUrl(urlInput)

  const isHttps = parsed.protocol === 'https:'

  return (
    <div className="space-y-6">
      {/* Input */}
      <div className="p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-xs space-y-3">
        <div className="flex items-center justify-between">
          <label className="text-xs font-semibold uppercase tracking-wider text-zinc-500 font-mono">
            URL to Parse
          </label>
          <button
            onClick={() => setUrlInput(SAMPLE_URL)}
            className="text-xs text-indigo-600 dark:text-indigo-400 hover:underline"
          >
            Load Sample URL
          </button>
        </div>

        <input
          type="text"
          value={urlInput}
          onChange={(e) => setUrlInput(e.target.value)}
          placeholder="https://example.com:8080/path/to/resource?query=1#hash"
          className="w-full px-3.5 py-2.5 text-sm font-mono rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
        />

        {parsed.error && urlInput.trim() && (
          <div className="p-3 rounded-xl bg-rose-500/10 text-rose-600 dark:text-rose-400 text-xs font-mono">
            {parsed.error}
          </div>
        )}
      </div>

      {/* Breakdown Grid */}
      {parsed.isValid && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {/* Protocol */}
            <div className="p-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-xs flex items-center justify-between">
              <div>
                <span className="text-[11px] font-mono uppercase text-zinc-400 block mb-0.5">Protocol</span>
                <span className="font-mono text-sm font-bold text-zinc-900 dark:text-white flex items-center gap-1.5">
                  {isHttps && <Lock className="w-3.5 h-3.5 text-emerald-500" />}
                  {parsed.protocol}
                </span>
              </div>
              <CopyButton value={parsed.protocol} />
            </div>

            {/* Hostname */}
            <div className="p-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-xs flex items-center justify-between">
              <div>
                <span className="text-[11px] font-mono uppercase text-zinc-400 block mb-0.5">Hostname</span>
                <span className="font-mono text-sm font-bold text-zinc-900 dark:text-white">
                  {parsed.hostname}
                </span>
              </div>
              <CopyButton value={parsed.hostname} />
            </div>

            {/* Port */}
            <div className="p-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-xs flex items-center justify-between">
              <div>
                <span className="text-[11px] font-mono uppercase text-zinc-400 block mb-0.5">Port</span>
                <span className="font-mono text-sm font-bold text-zinc-900 dark:text-white">
                  {parsed.port || 'Default'}
                </span>
              </div>
              <CopyButton value={parsed.port} />
            </div>

            {/* Pathname */}
            <div className="p-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-xs flex items-center justify-between sm:col-span-2">
              <div>
                <span className="text-[11px] font-mono uppercase text-zinc-400 block mb-0.5">Pathname</span>
                <span className="font-mono text-sm font-bold text-zinc-900 dark:text-white">
                  {parsed.pathname || '/'}
                </span>
              </div>
              <CopyButton value={parsed.pathname} />
            </div>

            {/* Hash Fragment */}
            <div className="p-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-xs flex items-center justify-between">
              <div>
                <span className="text-[11px] font-mono uppercase text-zinc-400 block mb-0.5">Hash Fragment</span>
                <span className="font-mono text-sm font-bold text-zinc-900 dark:text-white">
                  {parsed.hash || 'None'}
                </span>
              </div>
              <CopyButton value={parsed.hash} />
            </div>
          </div>

          {/* Query Parameters Table */}
          {parsed.queryParams.length > 0 && (
            <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 overflow-hidden shadow-xs">
              <div className="px-5 py-3 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950/50 flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-300 font-mono">
                  Query Parameters ({parsed.queryParams.length})
                </span>
              </div>

              <div className="divide-y divide-zinc-100 dark:divide-zinc-800">
                {parsed.queryParams.map((param, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-3.5 hover:bg-zinc-50 dark:hover:bg-zinc-850/50 text-xs font-mono"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-indigo-600 dark:text-indigo-400 font-semibold">{param.key}</span>
                      <span className="text-zinc-400">=</span>
                      <span className="text-zinc-800 dark:text-zinc-200">{param.value}</span>
                    </div>
                    <CopyButton value={param.value} label="Copy Value" />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
