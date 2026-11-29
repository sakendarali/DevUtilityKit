import React, { useState, useEffect } from 'react'
import { computeHash, HashAlgorithm } from '@/utils/hash'
import { CopyButton } from '@/components/common/CopyButton'
import { Hash, Upload, FileText, CheckCircle2, RotateCcw } from 'lucide-react'
import { useToast } from '@/context/ToastContext'

export const HashGeneratorTool: React.FC = () => {
  const [sourceType, setSourceType] = useState<'text' | 'file'>('text')
  const [textInput, setTextInput] = useState<string>('DevUtilityKit Secure Local Hash')
  const [uppercase, setUppercase] = useState<boolean>(false)

  // Hashes state
  const [sha256, setSha256] = useState<string>('')
  const [sha384, setSha384] = useState<string>('')
  const [sha512, setSha512] = useState<string>('')
  const [fileDetails, setFileDetails] = useState<{ name: string; size: number } | null>(null)
  const [loading, setLoading] = useState<boolean>(false)
  const { showToast } = useToast()

  const updateHashes = async (data: string | ArrayBuffer) => {
    setLoading(true)
    try {
      const [h256, h384, h512] = await Promise.all([
        computeHash(data, 'SHA-256'),
        computeHash(data, 'SHA-384'),
        computeHash(data, 'SHA-512'),
      ])
      setSha256(h256)
      setSha384(h384)
      setSha512(h512)
    } catch (err: any) {
      showToast('Error calculating hash: ' + err.message, 'error')
    } finally {
      setLoading(false)
    }
  }

  // Update on text change
  useEffect(() => {
    if (sourceType === 'text') {
      updateHashes(textInput)
    }
  }, [textInput, sourceType])

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    setFileDetails({ name: file.name, size: file.size })
    const reader = new FileReader()
    reader.onload = () => {
      if (reader.result instanceof ArrayBuffer) {
        updateHashes(reader.result)
        showToast(`Computed hashes for ${file.name}`, 'success')
      }
    }
    reader.readAsArrayBuffer(file)
  }

  const formatHash = (h: string) => (uppercase ? h.toUpperCase() : h.toLowerCase())

  return (
    <div className="space-y-6">
      {/* Input Options Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-xs">
        <div className="flex items-center gap-1.5 p-1 rounded-xl bg-zinc-100 dark:bg-zinc-800 text-xs font-semibold">
          <button
            onClick={() => setSourceType('text')}
            className={`px-3.5 py-1.5 rounded-lg transition-all flex items-center gap-1.5 ${
              sourceType === 'text'
                ? 'bg-white dark:bg-zinc-700 text-indigo-600 dark:text-indigo-400 shadow-xs'
                : 'text-zinc-600 dark:text-zinc-400'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Hash Plain Text</span>
          </button>
          <button
            onClick={() => setSourceType('file')}
            className={`px-3.5 py-1.5 rounded-lg transition-all flex items-center gap-1.5 ${
              sourceType === 'file'
                ? 'bg-white dark:bg-zinc-700 text-indigo-600 dark:text-indigo-400 shadow-xs'
                : 'text-zinc-600 dark:text-zinc-400'
            }`}
          >
            <Upload className="w-3.5 h-3.5" />
            <span>Hash Local File</span>
          </button>
        </div>

        <label className="flex items-center gap-2 text-xs font-medium text-zinc-700 dark:text-zinc-300 cursor-pointer">
          <input
            type="checkbox"
            checked={uppercase}
            onChange={(e) => setUppercase(e.target.checked)}
            className="rounded border-zinc-300 text-indigo-600 focus:ring-indigo-500"
          />
          <span>UPPERCASE Hex</span>
        </label>
      </div>

      {/* Input Target */}
      {sourceType === 'text' ? (
        <div className="p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-xs space-y-2">
          <label className="text-xs font-semibold uppercase tracking-wider text-zinc-500 font-mono">
            Input Text
          </label>
          <textarea
            value={textInput}
            onChange={(e) => setTextInput(e.target.value)}
            placeholder="Type or paste text to compute hashes in real-time..."
            rows={3}
            className="w-full p-3.5 text-sm font-mono rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 resize-y"
          />
        </div>
      ) : (
        <div className="p-8 rounded-2xl border-2 border-dashed border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-center space-y-3">
          <Upload className="w-10 h-10 text-indigo-500 mx-auto" />
          <div>
            <label className="cursor-pointer inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-semibold hover:bg-indigo-500 transition-colors">
              <span>Choose File to Hash</span>
              <input type="file" onChange={handleFileUpload} className="hidden" />
            </label>
            <p className="text-xs text-zinc-400 mt-2">
              File is read entirely in local memory via Web Crypto API. No files are uploaded to any server.
            </p>
          </div>
          {fileDetails && (
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-zinc-100 dark:bg-zinc-800 text-xs font-mono">
              <span className="font-semibold">{fileDetails.name}</span>
              <span className="text-zinc-400">({(fileDetails.size / 1024).toFixed(1)} KB)</span>
            </div>
          )}
        </div>
      )}

      {/* Computed Hashes */}
      <div className="space-y-4">
        {/* SHA-256 */}
        <div className="p-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-xs space-y-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-blue-500/10 text-blue-500 border border-blue-500/20">
                256-bit
              </span>
              <span className="text-xs font-bold text-zinc-900 dark:text-white">SHA-256</span>
            </div>
            <CopyButton value={formatHash(sha256)} />
          </div>
          <div className="p-3 rounded-xl bg-zinc-50 dark:bg-zinc-850 font-mono text-xs text-zinc-800 dark:text-zinc-200 break-all select-all border border-zinc-100 dark:border-zinc-800">
            {formatHash(sha256) || 'Calculating...'}
          </div>
        </div>

        {/* SHA-384 */}
        <div className="p-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-xs space-y-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-purple-500/10 text-purple-500 border border-purple-500/20">
                384-bit
              </span>
              <span className="text-xs font-bold text-zinc-900 dark:text-white">SHA-384</span>
            </div>
            <CopyButton value={formatHash(sha384)} />
          </div>
          <div className="p-3 rounded-xl bg-zinc-50 dark:bg-zinc-850 font-mono text-xs text-zinc-800 dark:text-zinc-200 break-all select-all border border-zinc-100 dark:border-zinc-800">
            {formatHash(sha384) || 'Calculating...'}
          </div>
        </div>

        {/* SHA-512 */}
        <div className="p-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-xs space-y-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
                512-bit
              </span>
              <span className="text-xs font-bold text-zinc-900 dark:text-white">SHA-512</span>
            </div>
            <CopyButton value={formatHash(sha512)} />
          </div>
          <div className="p-3 rounded-xl bg-zinc-50 dark:bg-zinc-850 font-mono text-xs text-zinc-800 dark:text-zinc-200 break-all select-all border border-zinc-100 dark:border-zinc-800">
            {formatHash(sha512) || 'Calculating...'}
          </div>
        </div>
      </div>
    </div>
  )
}
