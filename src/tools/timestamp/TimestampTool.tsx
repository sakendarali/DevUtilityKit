import React, { useState, useEffect } from 'react'
import { parseTimestamp, TimestampInfo } from '@/utils/timestamp'
import { CopyButton } from '@/components/common/CopyButton'
import { Clock, Play, Pause, Calendar, ArrowRight, RotateCcw } from 'lucide-react'

export const TimestampTool: React.FC = () => {
  const [currentSec, setCurrentSec] = useState<number>(Math.floor(Date.now() / 1000))
  const [currentMs, setCurrentMs] = useState<number>(Date.now())
  const [isLive, setIsLive] = useState<boolean>(true)

  // Converter state
  const [timestampInput, setTimestampInput] = useState<string>(Math.floor(Date.now() / 1000).toString())
  const [dateInput, setDateInput] = useState<string>(new Date().toISOString().slice(0, 16))
  const [parsedInfo, setParsedInfo] = useState<TimestampInfo | null>(() => parseTimestamp(Date.now()))

  // Live timer
  useEffect(() => {
    if (!isLive) return
    const interval = setInterval(() => {
      const now = Date.now()
      setCurrentMs(now)
      setCurrentSec(Math.floor(now / 1000))
    }, 1000)
    return () => clearInterval(interval)
  }, [isLive])

  // Parse whenever timestampInput changes
  useEffect(() => {
    if (!timestampInput.trim()) {
      setParsedInfo(null)
      return
    }
    const info = parseTimestamp(timestampInput)
    setParsedInfo(info)
  }, [timestampInput])

  const handleDateConvert = (dStr: string) => {
    setDateInput(dStr)
    const d = new Date(dStr)
    if (!isNaN(d.getTime())) {
      setTimestampInput(Math.floor(d.getTime() / 1000).toString())
    }
  }

  const setPreset = (offsetSec: number) => {
    const target = Math.floor(Date.now() / 1000) + offsetSec
    setTimestampInput(target.toString())
  }

  return (
    <div className="space-y-6">
      {/* Live Current Epoch Banner */}
      <div className="p-5 rounded-2xl border border-indigo-500/20 bg-gradient-to-r from-indigo-500/10 via-blue-500/5 to-transparent flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-xl bg-indigo-600 text-white shadow-md shadow-indigo-600/20">
            <Clock className="w-6 h-6 animate-spin-slow" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-indigo-500 font-mono">
                Current Unix Epoch
              </span>
              <span className={`w-2 h-2 rounded-full ${isLive ? 'bg-emerald-500 animate-pulse' : 'bg-zinc-400'}`} />
            </div>
            <div className="flex items-baseline gap-4 mt-1">
              <div>
                <span className="text-2xl sm:text-3xl font-extrabold font-mono text-zinc-900 dark:text-white">
                  {currentSec}
                </span>
                <span className="text-xs text-zinc-400 ml-1.5 font-mono">seconds</span>
              </div>
              <div className="hidden sm:block text-xs font-mono text-zinc-500">
                ({currentMs} ms)
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsLive(!isLive)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-zinc-700 dark:text-zinc-200 hover:bg-zinc-50 dark:hover:bg-zinc-750 transition-colors"
          >
            {isLive ? <Pause className="w-3.5 h-3.5 text-amber-500" /> : <Play className="w-3.5 h-3.5 text-emerald-500" />}
            <span>{isLive ? 'Pause Ticker' : 'Resume Ticker'}</span>
          </button>
          <CopyButton value={currentSec.toString()} label="Copy Seconds" />
          <CopyButton value={currentMs.toString()} label="Copy Millis" />
        </div>
      </div>

      {/* Converter Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Timestamp to Date Input Card */}
        <div className="p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-zinc-900 dark:text-white flex items-center gap-2">
              <Clock className="w-4 h-4 text-indigo-500" />
              <span>Timestamp to Human Date</span>
            </h2>
            <button
              onClick={() => setTimestampInput(Math.floor(Date.now() / 1000).toString())}
              className="text-xs text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Reset to Now</span>
            </button>
          </div>

          <div>
            <label className="block text-xs text-zinc-500 mb-1">
              Unix Epoch (Seconds or Milliseconds)
            </label>
            <input
              type="text"
              value={timestampInput}
              onChange={(e) => setTimestampInput(e.target.value)}
              placeholder="e.g. 1732851884 or 1732851884000"
              className="w-full px-3.5 py-2.5 text-sm font-mono rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            />
          </div>

          {/* Quick presets */}
          <div className="flex flex-wrap gap-2 text-xs">
            <button
              onClick={() => setPreset(0)}
              className="px-2.5 py-1 rounded-lg bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 text-zinc-700 dark:text-zinc-300 transition-colors"
            >
              Now
            </button>
            <button
              onClick={() => setPreset(-3600)}
              className="px-2.5 py-1 rounded-lg bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 text-zinc-700 dark:text-zinc-300 transition-colors"
            >
              -1 Hour
            </button>
            <button
              onClick={() => setPreset(-86400)}
              className="px-2.5 py-1 rounded-lg bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 text-zinc-700 dark:text-zinc-300 transition-colors"
            >
              -1 Day
            </button>
            <button
              onClick={() => setPreset(86400)}
              className="px-2.5 py-1 rounded-lg bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 text-zinc-700 dark:text-zinc-300 transition-colors"
            >
              +1 Day
            </button>
          </div>
        </div>

        {/* Date to Timestamp Input Card */}
        <div className="p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-xs space-y-4">
          <h2 className="text-sm font-bold text-zinc-900 dark:text-white flex items-center gap-2">
            <Calendar className="w-4 h-4 text-purple-500" />
            <span>Date & Time to Timestamp</span>
          </h2>

          <div>
            <label className="block text-xs text-zinc-500 mb-1">Select Local Date and Time</label>
            <input
              type="datetime-local"
              value={dateInput}
              onChange={(e) => handleDateConvert(e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm font-mono rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
            />
          </div>

          <div className="text-xs text-zinc-500 leading-relaxed">
            Changing the date picker instantly synchronizes the timestamp converter on the left.
          </div>
        </div>
      </div>

      {/* Breakdown Results */}
      {parsedInfo && (
        <div className="p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-xs space-y-4">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-500 font-mono">
            Converted Date Formats
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
            <div className="p-3.5 rounded-xl border border-zinc-100 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-850 flex items-center justify-between">
              <div>
                <span className="text-zinc-400 block mb-0.5 font-mono">ISO 8601</span>
                <span className="font-mono font-medium text-zinc-900 dark:text-white select-all">
                  {parsedInfo.iso}
                </span>
              </div>
              <CopyButton value={parsedInfo.iso} />
            </div>

            <div className="p-3.5 rounded-xl border border-zinc-100 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-850 flex items-center justify-between">
              <div>
                <span className="text-zinc-400 block mb-0.5 font-mono">UTC Format (GMT)</span>
                <span className="font-mono font-medium text-zinc-900 dark:text-white select-all">
                  {parsedInfo.utcString}
                </span>
              </div>
              <CopyButton value={parsedInfo.utcString} />
            </div>

            <div className="p-3.5 rounded-xl border border-zinc-100 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-850 flex items-center justify-between">
              <div>
                <span className="text-zinc-400 block mb-0.5 font-mono">
                  Local Time ({parsedInfo.timezone})
                </span>
                <span className="font-mono font-medium text-zinc-900 dark:text-white select-all">
                  {parsedInfo.localString}
                </span>
              </div>
              <CopyButton value={parsedInfo.localString} />
            </div>

            <div className="p-3.5 rounded-xl border border-zinc-100 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-850 flex items-center justify-between">
              <div>
                <span className="text-zinc-400 block mb-0.5 font-mono">Relative Time</span>
                <span className="font-medium text-emerald-600 dark:text-emerald-400">
                  {parsedInfo.relative} ({parsedInfo.dayOfWeek})
                </span>
              </div>
              <CopyButton value={parsedInfo.relative} />
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
