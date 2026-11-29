import React, { useState, useEffect } from 'react'
import { CodeEditor } from '@/components/common/CodeEditor'
import { encodeBase64, decodeBase64 } from '@/utils/base64'
import { ArrowLeftRight, Binary, FileText } from 'lucide-react'
import { useToast } from '@/context/ToastContext'

export const Base64Tool: React.FC = () => {
  const [mode, setMode] = useState<'encode' | 'decode'>('encode')
  const [inputText, setInputText] = useState('Hello, DevUtilityKit! 🚀')
  const [outputText, setOutputText] = useState('')
  const [error, setError] = useState<string | null>(null)
  const { showToast } = useToast()

  useEffect(() => {
    if (!inputText) {
      setOutputText('')
      setError(null)
      return
    }

    if (mode === 'encode') {
      const res = encodeBase64(inputText)
      if (res.success) {
        setOutputText(res.result)
        setError(null)
      } else {
        setError(res.error || 'Encoding error')
      }
    } else {
      const res = decodeBase64(inputText)
      if (res.success) {
        setOutputText(res.result)
        setError(null)
      } else {
        setError(res.error || 'Decoding error')
      }
    }
  }, [inputText, mode])

  const handleSwap = () => {
    setMode((prev) => (prev === 'encode' ? 'decode' : 'encode'))
    setInputText(outputText)
    showToast(`Switched mode to ${mode === 'encode' ? 'Decode' : 'Encode'}`, 'info')
  }

  const handleSample = () => {
    if (mode === 'encode') {
      setInputText('DevUtilityKit: Empowering developers with 100% private local tools! ✨')
    } else {
      setInputText('RGV2VXRpbGl0eUtpdDogRW1wb3dlcmluZyBkZXZlbG9wZXJzIHdpdGggMTAwJSBwcml2YXRlIGxvY2FsIHRvb2xzISDimKg=')
    }
  }

  return (
    <div className="space-y-4">
      {/* Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-xs">
        {/* Mode Selector */}
        <div className="flex items-center gap-1.5 p-1 rounded-xl bg-zinc-100 dark:bg-zinc-800 text-xs font-semibold">
          <button
            onClick={() => setMode('encode')}
            className={`px-3.5 py-1.5 rounded-lg transition-all flex items-center gap-1.5 ${
              mode === 'encode'
                ? 'bg-white dark:bg-zinc-700 text-indigo-600 dark:text-indigo-400 shadow-xs'
                : 'text-zinc-600 dark:text-zinc-400'
            }`}
          >
            <Binary className="w-3.5 h-3.5" />
            <span>Encode Text to Base64</span>
          </button>
          <button
            onClick={() => setMode('decode')}
            className={`px-3.5 py-1.5 rounded-lg transition-all flex items-center gap-1.5 ${
              mode === 'decode'
                ? 'bg-white dark:bg-zinc-700 text-indigo-600 dark:text-indigo-400 shadow-xs'
                : 'text-zinc-600 dark:text-zinc-400'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Decode Base64 to Text</span>
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleSwap}
            disabled={!outputText}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-750 disabled:opacity-40 transition-colors"
            title="Swap input and output"
          >
            <ArrowLeftRight className="w-3.5 h-3.5 text-indigo-500" />
            <span>Swap Input / Output</span>
          </button>

          <button
            onClick={handleSample}
            className="px-3 py-1.5 text-xs font-medium rounded-xl text-zinc-600 dark:text-zinc-400 hover:text-indigo-600 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
          >
            Load Sample
          </button>
        </div>
      </div>

      {/* Side-by-side or stacked editors */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <CodeEditor
          value={inputText}
          onChange={setInputText}
          label={mode === 'encode' ? 'Raw Text (UTF-8)' : 'Base64 Encoded Input'}
          placeholder={mode === 'encode' ? 'Type or paste plain text here...' : 'Paste valid Base64 string...'}
          language={mode === 'encode' ? 'text' : 'base64'}
          downloadFileName={mode === 'encode' ? 'plain.txt' : 'encoded.b64'}
          minHeight="340px"
        />

        <CodeEditor
          value={outputText}
          readOnly
          label={mode === 'encode' ? 'Base64 Result' : 'Decoded Plain Text'}
          placeholder="Result will appear here automatically..."
          language={mode === 'encode' ? 'base64' : 'text'}
          downloadFileName={mode === 'encode' ? 'encoded.b64' : 'decoded.txt'}
          minHeight="340px"
          error={error}
        />
      </div>
    </div>
  )
}
