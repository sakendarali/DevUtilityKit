import React, { useState, useEffect } from 'react'
import { CodeEditor } from '@/components/common/CodeEditor'
import { encodeHtmlEntities, decodeHtmlEntities } from '@/utils/html'
import { CopyButton } from '@/components/common/CopyButton'
import { Code, ArrowLeftRight, BookOpen } from 'lucide-react'

const COMMON_ENTITIES = [
  { char: '<', entity: '&lt;', name: 'Less than' },
  { char: '>', entity: '&gt;', name: 'Greater than' },
  { char: '&', entity: '&amp;', name: 'Ampersand' },
  { char: '"', entity: '&quot;', name: 'Double quote' },
  { char: "'", entity: '&#39;', name: 'Single quote' },
  { char: '©', entity: '&copy;', name: 'Copyright' },
  { char: '®', entity: '&reg;', name: 'Registered trademark' },
  { char: '€', entity: '&euro;', name: 'Euro sign' },
  { char: '—', entity: '&mdash;', name: 'Em dash' },
]

export const HtmlEncoderTool: React.FC = () => {
  const [mode, setMode] = useState<'encode' | 'decode'>('encode')
  const [encodeAll, setEncodeAll] = useState<boolean>(false)
  const [inputText, setInputText] = useState('<div class="alert">Hello & Welcome! "Safe & Sound" <script>alert(1)</script></div>')
  const [outputText, setOutputText] = useState('')

  useEffect(() => {
    if (!inputText) {
      setOutputText('')
      return
    }

    if (mode === 'encode') {
      setOutputText(encodeHtmlEntities(inputText, encodeAll))
    } else {
      setOutputText(decodeHtmlEntities(inputText))
    }
  }, [inputText, mode, encodeAll])

  const handleSwap = () => {
    setMode((prev) => (prev === 'encode' ? 'decode' : 'encode'))
    setInputText(outputText)
  }

  return (
    <div className="space-y-6">
      {/* Controls Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-xs">
        <div className="flex items-center gap-1.5 p-1 rounded-xl bg-zinc-100 dark:bg-zinc-800 text-xs font-semibold">
          <button
            onClick={() => setMode('encode')}
            className={`px-3.5 py-1.5 rounded-lg transition-all ${
              mode === 'encode'
                ? 'bg-white dark:bg-zinc-700 text-indigo-600 dark:text-indigo-400 shadow-xs'
                : 'text-zinc-600 dark:text-zinc-400'
            }`}
          >
            HTML Entity Encode
          </button>
          <button
            onClick={() => setMode('decode')}
            className={`px-3.5 py-1.5 rounded-lg transition-all ${
              mode === 'decode'
                ? 'bg-white dark:bg-zinc-700 text-indigo-600 dark:text-indigo-400 shadow-xs'
                : 'text-zinc-600 dark:text-zinc-400'
            }`}
          >
            HTML Entity Decode
          </button>
        </div>

        <div className="flex items-center gap-3">
          {mode === 'encode' && (
            <label className="flex items-center gap-1.5 text-xs text-zinc-700 dark:text-zinc-300 cursor-pointer">
              <input
                type="checkbox"
                checked={encodeAll}
                onChange={(e) => setEncodeAll(e.target.checked)}
                className="rounded border-zinc-300 text-indigo-600 focus:ring-indigo-500"
              />
              <span>Encode All Non-Alphanumeric (Decimal)</span>
            </label>
          )}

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

      {/* Editor Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <CodeEditor
          value={inputText}
          onChange={setInputText}
          label={mode === 'encode' ? 'Raw HTML / Text' : 'Encoded HTML Entities'}
          placeholder="Type or paste HTML markup or plain text..."
          minHeight="320px"
        />

        <CodeEditor
          value={outputText}
          readOnly
          label={mode === 'encode' ? 'Safe HTML Entities' : 'Decoded Text'}
          placeholder="Result will appear here..."
          minHeight="320px"
        />
      </div>

      {/* Common HTML Entities Reference */}
      <div className="p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-xs space-y-3">
        <h3 className="text-sm font-bold text-zinc-900 dark:text-white flex items-center gap-2">
          <BookOpen className="w-4 h-4 text-indigo-500" />
          <span>Common HTML Entity Cheatsheet</span>
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 text-xs">
          {COMMON_ENTITIES.map((item) => (
            <div
              key={item.entity}
              className="p-2.5 rounded-xl border border-zinc-100 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-850 flex items-center justify-between"
            >
              <div>
                <span className="font-mono font-bold text-sm text-zinc-900 dark:text-white mr-2">
                  {item.char}
                </span>
                <span className="font-mono text-indigo-600 dark:text-indigo-400">{item.entity}</span>
              </div>
              <CopyButton value={item.entity} label="" className="p-1 px-1.5" />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
