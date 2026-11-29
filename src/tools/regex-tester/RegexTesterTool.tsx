import React, { useState, useMemo } from 'react'
import { Regex, Sparkles, AlertCircle, CheckCircle2, Copy } from 'lucide-react'
import { CopyButton } from '@/components/common/CopyButton'
import { useToast } from '@/context/ToastContext'

interface MatchResult {
  index: number
  match: string
  groups: string[]
}

const PRESETS = [
  { name: 'Email Address', pattern: '[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}', flags: 'gi' },
  { name: 'URL / Link', pattern: 'https?:\\/\\/(www\\.)?[-a-zA-Z0-9@:%._\\+~#=]{1,256}\\.[a-zA-Z0-9()]{1,6}\\b([-a-zA-Z0-9()@:%_\\+.~#?&//=]*)', flags: 'gi' },
  { name: 'IPv4 Address', pattern: '\\b(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\\b', flags: 'g' },
  { name: 'UUID v4', pattern: '[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}', flags: 'gi' },
  { name: 'Hex Color', pattern: '#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})', flags: 'gi' },
]

const SAMPLE_TEXT = `Welcome to DevUtilityKit!
Contact: support@devutilitykit.io or admin@example.com
Server IP: 192.168.1.1 or 10.0.0.1
Website: https://devutilitykit.io/docs
UUID: 550e8400-e29b-41d4-a716-446655440000
Theme primary color: #4f46e5`

export const RegexTesterTool: React.FC = () => {
  const [pattern, setPattern] = useState<string>('[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}')
  const [flags, setFlags] = useState<{ [key: string]: boolean }>({
    g: true,
    i: true,
    m: false,
    s: false,
  })
  const [testText, setTestText] = useState<string>(SAMPLE_TEXT)
  const { showToast } = useToast()

  const flagStr = Object.keys(flags)
    .filter((k) => flags[k])
    .join('')

  const { matches, error } = useMemo(() => {
    if (!pattern) return { matches: [], error: null }
    try {
      const reg = new RegExp(pattern, flagStr)
      const results: MatchResult[] = []

      if (flagStr.includes('g')) {
        let match: RegExpExecArray | null
        let iterations = 0
        while ((match = reg.exec(testText)) !== null && iterations < 500) {
          results.push({
            index: match.index,
            match: match[0],
            groups: match.slice(1),
          })
          if (match.index === reg.lastIndex) {
            reg.lastIndex++
          }
          iterations++
        }
      } else {
        const match = reg.exec(testText)
        if (match) {
          results.push({
            index: match.index,
            match: match[0],
            groups: match.slice(1),
          })
        }
      }

      return { matches: results, error: null }
    } catch (err: any) {
      return { matches: [], error: err.message }
    }
  }, [pattern, flagStr, testText])

  const loadPreset = (p: (typeof PRESETS)[0]) => {
    setPattern(p.pattern)
    const newFlags = { g: p.flags.includes('g'), i: p.flags.includes('i'), m: p.flags.includes('m'), s: p.flags.includes('s') }
    setFlags(newFlags)
    showToast(`Loaded ${p.name} pattern`, 'info')
  }

  // Highlight matches in text
  const renderedText = useMemo(() => {
    if (!pattern || matches.length === 0 || error) {
      return <span>{testText}</span>
    }

    const segments: React.ReactNode[] = []
    let lastIndex = 0

    matches.forEach((m, idx) => {
      // Unmatched leading text
      if (m.index > lastIndex) {
        segments.push(
          <span key={`text-${lastIndex}`}>{testText.slice(lastIndex, m.index)}</span>
        )
      }
      // Matched text
      segments.push(
        <mark
          key={`match-${idx}`}
          className="bg-amber-300 dark:bg-amber-500/30 text-amber-950 dark:text-amber-200 px-0.5 rounded font-bold"
          title={`Match #${idx + 1}`}
        >
          {m.match}
        </mark>
      )
      lastIndex = m.index + m.match.length
    })

    if (lastIndex < testText.length) {
      segments.push(<span key={`tail-${lastIndex}`}>{testText.slice(lastIndex)}</span>)
    }

    return segments
  }, [matches, testText, pattern, error])

  return (
    <div className="space-y-6">
      {/* Pattern Input Card */}
      <div className="p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <label className="text-xs font-semibold uppercase tracking-wider text-zinc-500 font-mono">
            Regular Expression
          </label>
          {/* Quick Presets */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] text-zinc-400 mr-1">Presets:</span>
            {PRESETS.map((p) => (
              <button
                key={p.name}
                onClick={() => loadPreset(p)}
                className="px-2 py-0.5 rounded-md bg-zinc-100 dark:bg-zinc-800 hover:bg-indigo-500/10 hover:text-indigo-600 dark:hover:text-indigo-400 text-xs transition-colors"
              >
                {p.name}
              </button>
            ))}
          </div>
        </div>

        {/* Pattern & Flags row */}
        <div className="flex items-center rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 px-3.5 py-2 font-mono text-sm">
          <span className="text-zinc-400 select-none mr-1.5">/</span>
          <input
            type="text"
            value={pattern}
            onChange={(e) => setPattern(e.target.value)}
            placeholder="Regex pattern..."
            className="flex-1 bg-transparent text-zinc-900 dark:text-zinc-100 focus:outline-none"
          />
          <span className="text-zinc-400 select-none mx-1.5">/</span>
          <span className="text-indigo-600 dark:text-indigo-400 font-semibold">{flagStr}</span>
        </div>

        {/* Flags checkboxes */}
        <div className="flex flex-wrap items-center gap-4 text-xs font-mono">
          <span className="text-zinc-400 font-sans">Flags:</span>
          {[
            { key: 'g', label: 'global (g)' },
            { key: 'i', label: 'case-insensitive (i)' },
            { key: 'm', label: 'multiline (m)' },
            { key: 's', label: 'dotAll (s)' },
          ].map(({ key, label }) => (
            <label key={key} className="flex items-center gap-1.5 cursor-pointer text-zinc-700 dark:text-zinc-300">
              <input
                type="checkbox"
                checked={flags[key]}
                onChange={(e) => setFlags({ ...flags, [key]: e.target.checked })}
                className="rounded border-zinc-300 text-indigo-600 focus:ring-indigo-500"
              />
              <span>{label}</span>
            </label>
          ))}
        </div>

        {error && (
          <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-600 dark:text-rose-400 text-xs font-mono flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>Regex Error: {error}</span>
          </div>
        )}
      </div>

      {/* Test String and Visual Matcher */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Test Text Input */}
        <div className="p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <label className="text-xs font-semibold uppercase tracking-wider text-zinc-500 font-mono">
              Test String
            </label>
            <button
              onClick={() => setTestText(SAMPLE_TEXT)}
              className="text-xs text-zinc-400 hover:text-indigo-500"
            >
              Reset Text
            </button>
          </div>
          <textarea
            value={testText}
            onChange={(e) => setTestText(e.target.value)}
            placeholder="Type or paste sample text here..."
            rows={10}
            className="w-full p-3 font-mono text-xs sm:text-sm rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 resize-y"
          />
        </div>

        {/* Visual Highlighting Preview */}
        <div className="p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500 font-mono">
                Match Highlighting
              </span>
              <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-indigo-500/10 text-indigo-500 border border-indigo-500/20 font-mono">
                {matches.length} {matches.length === 1 ? 'match' : 'matches'}
              </span>
            </div>
          </div>

          <div className="p-3 font-mono text-xs sm:text-sm rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950/70 text-zinc-800 dark:text-zinc-200 h-[240px] overflow-y-auto whitespace-pre-wrap break-all leading-relaxed">
            {renderedText}
          </div>
        </div>
      </div>

      {/* Captured Groups Table */}
      {matches.length > 0 && (
        <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 overflow-hidden shadow-xs">
          <div className="px-5 py-3 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950/50 flex items-center justify-between">
            <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-300 font-mono">
              Captured Matches ({matches.length})
            </h3>
          </div>

          <div className="divide-y divide-zinc-100 dark:divide-zinc-800 max-h-[300px] overflow-y-auto">
            {matches.map((m, idx) => (
              <div key={idx} className="flex items-center justify-between p-3.5 hover:bg-zinc-50 dark:hover:bg-zinc-850/50 text-xs font-mono">
                <div className="flex items-center gap-3">
                  <span className="text-zinc-400 w-8">#{idx + 1}</span>
                  <span className="font-semibold text-zinc-900 dark:text-white bg-zinc-100 dark:bg-zinc-800 px-2 py-0.5 rounded">
                    {m.match}
                  </span>
                  <span className="text-zinc-400">@ index {m.index}</span>
                  {m.groups.length > 0 && (
                    <span className="text-indigo-500">
                      Groups: [{m.groups.map((g) => `"${g}"`).join(', ')}]
                    </span>
                  )}
                </div>
                <CopyButton value={m.match} />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
