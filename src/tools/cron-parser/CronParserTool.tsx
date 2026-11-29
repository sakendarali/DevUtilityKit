import React, { useState } from 'react'
import { parseCronExpression } from '@/utils/cron'
import { CalendarClock, CheckCircle2, AlertCircle, Clock, Calendar } from 'lucide-react'
import { CopyButton } from '@/components/common/CopyButton'

const PRESETS = [
  { name: 'Every minute', expr: '* * * * *' },
  { name: 'Every 15 minutes', expr: '*/15 * * * *' },
  { name: 'Hourly at :00', expr: '0 * * * *' },
  { name: 'Daily at Midnight', expr: '0 0 * * *' },
  { name: 'Weekdays at 9 AM', expr: '0 9 * * 1-5' },
  { name: '1st of every month', expr: '0 0 1 * *' },
]

export const CronParserTool: React.FC = () => {
  const [expression, setExpression] = useState<string>('*/15 * * * *')
  const parsed = parseCronExpression(expression)

  return (
    <div className="space-y-6">
      {/* Expression Input Card */}
      <div className="p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <label className="text-xs font-semibold uppercase tracking-wider text-zinc-500 font-mono">
            Cron Expression (5-Field Standard)
          </label>
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] text-zinc-400 mr-1">Presets:</span>
            {PRESETS.map((p) => (
              <button
                key={p.name}
                onClick={() => setExpression(p.expr)}
                className="px-2 py-0.5 rounded-md bg-zinc-100 dark:bg-zinc-800 hover:bg-indigo-500/10 hover:text-indigo-600 dark:hover:text-indigo-400 text-xs transition-colors"
              >
                {p.name}
              </button>
            ))}
          </div>
        </div>

        <input
          type="text"
          value={expression}
          onChange={(e) => setExpression(e.target.value)}
          placeholder="* * * * *"
          className="w-full px-4 py-3 text-lg font-mono font-bold rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-indigo-600 dark:text-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
        />

        {/* Natural Language Summary Banner */}
        {parsed.isValid ? (
          <div className="p-4 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-950 dark:text-indigo-200 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <CalendarClock className="w-5 h-5 text-indigo-500 shrink-0" />
              <div>
                <span className="text-xs font-semibold uppercase font-mono block text-indigo-500">
                  Human-Readable Schedule
                </span>
                <span className="text-sm font-bold">{parsed.description}</span>
              </div>
            </div>
            <CopyButton value={parsed.description} label="Copy Text" />
          </div>
        ) : (
          <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-600 dark:text-rose-400 text-xs font-mono flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{parsed.error}</span>
          </div>
        )}
      </div>

      {/* Field Breakdown Cards */}
      {parsed.isValid && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {parsed.fields.map((field) => (
              <div
                key={field.name}
                className="p-3.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-xs space-y-1"
              >
                <div className="flex items-center justify-between text-[11px] text-zinc-400 font-mono">
                  <span>{field.name}</span>
                  <span>{field.allowedRange}</span>
                </div>
                <div className="text-base font-bold font-mono text-zinc-900 dark:text-white">
                  {field.value}
                </div>
                <p className="text-xs text-zinc-500">{field.description}</p>
              </div>
            ))}
          </div>

          {/* Next Runs List */}
          <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 overflow-hidden shadow-xs">
            <div className="px-5 py-3 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950/50 flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-300 font-mono flex items-center gap-2">
                <Calendar className="w-4 h-4 text-indigo-500" />
                <span>Next 5 Execution Timestamps</span>
              </span>
            </div>

            <div className="divide-y divide-zinc-100 dark:divide-zinc-800">
              {parsed.nextRuns.map((date, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between p-3.5 hover:bg-zinc-50 dark:hover:bg-zinc-850/50 text-xs font-mono"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-zinc-400 w-6">#{idx + 1}</span>
                    <span className="font-semibold text-zinc-900 dark:text-white">
                      {date.toLocaleString()}
                    </span>
                    <span className="text-zinc-400">({date.toUTCString()})</span>
                  </div>
                  <CopyButton value={date.toISOString()} label="ISO" />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
