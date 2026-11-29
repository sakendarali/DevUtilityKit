import React, { useState } from 'react'
import { decodeJwt } from '@/utils/jwt'
import { CopyButton } from '@/components/common/CopyButton'
import { ShieldAlert, KeyRound, CheckCircle2, Clock, AlertTriangle, FileCode } from 'lucide-react'
import { useToast } from '@/context/ToastContext'

const SAMPLE_JWT = `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkFsaWNlIERldmVsb3BlciIsImFkbWluIjp0cnVlLCJyb2xlcyI6WyJkZXZlbG9wZXIiLCJhZG1pbiJdLCJpYXQiOjE1MTYyMzkwMjIsImV4cCI6MjYxOTU1OTAyMn0.4fG6Sg56jRkR8_99k9M0m7sXG_221144sampleSig`

export const JwtDecoderTool: React.FC = () => {
  const [tokenInput, setTokenInput] = useState<string>(SAMPLE_JWT)
  const { showToast } = useToast()

  const decoded = decodeJwt(tokenInput)

  return (
    <div className="space-y-6">
      {/* Security Banner Alert */}
      <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-900 dark:text-amber-200 text-xs sm:text-sm flex items-start gap-3">
        <ShieldAlert className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
        <div className="space-y-1">
          <p className="font-bold">Security Notice: Decoding is NOT Signature Verification</p>
          <p className="text-xs text-amber-800 dark:text-amber-300 leading-relaxed">
            This tool parses Base64URL-encoded JSON Web Tokens purely for client inspection. Anyone
            can decode or alter unverified JWT claims. Always verify the signature using your backend
            secret or public key before trusting any claim. Your tokens are processed 100% locally in
            memory and never sent to any server.
          </p>
        </div>
      </div>

      {/* Input Field */}
      <div className="p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-xs space-y-3">
        <div className="flex items-center justify-between">
          <label className="text-xs font-semibold uppercase tracking-wider text-zinc-500 font-mono">
            Encoded JWT Token
          </label>
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                setTokenInput(SAMPLE_JWT)
                showToast('Loaded sample JWT', 'info')
              }}
              className="text-xs text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1"
            >
              <FileCode className="w-3.5 h-3.5" />
              <span>Load Sample Token</span>
            </button>
            <span className="text-zinc-400">•</span>
            <button
              onClick={() => {
                setTokenInput('')
                showToast('Cleared token input', 'info')
              }}
              className="text-xs text-rose-500 hover:underline"
            >
              Clear
            </button>
          </div>
        </div>

        <textarea
          value={tokenInput}
          onChange={(e) => setTokenInput(e.target.value)}
          placeholder="Paste JWT here (e.g. eyJhbGciOi...)"
          rows={4}
          className="w-full p-3.5 text-xs sm:text-sm font-mono rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 break-all resize-y"
        />

        {/* Color-Coded Token Structure Display */}
        {decoded.validFormat && (
          <div className="pt-2">
            <span className="text-[11px] font-mono uppercase text-zinc-400 block mb-1.5">
              Token Structure Segments
            </span>
            <div className="p-3 rounded-xl bg-zinc-950 font-mono text-xs break-all leading-relaxed select-all">
              <span className="text-rose-400 font-semibold">{decoded.rawHeader}</span>
              <span className="text-zinc-500">.</span>
              <span className="text-indigo-400 font-semibold">{decoded.rawPayload}</span>
              <span className="text-zinc-500">.</span>
              <span className="text-emerald-400 font-semibold">{decoded.rawSignature}</span>
            </div>
            <div className="flex items-center gap-4 mt-2 text-[11px] font-mono text-zinc-400">
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-400 inline-block" /> Header
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-indigo-400 inline-block" /> Payload
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 inline-block" /> Signature
              </span>
            </div>
          </div>
        )}

        {decoded.error && tokenInput.trim() && (
          <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-600 dark:text-rose-400 text-xs font-mono">
            {decoded.error}
          </div>
        )}
      </div>

      {/* Decoded Claims & Details */}
      {decoded.validFormat && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Header Panel */}
          <div className="p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-rose-400" />
                <h3 className="text-sm font-bold text-zinc-900 dark:text-white">
                  Header (JOSE Metadata)
                </h3>
              </div>
              <CopyButton value={JSON.stringify(decoded.header, null, 2)} />
            </div>

            <pre className="p-3.5 rounded-xl bg-zinc-50 dark:bg-zinc-950/80 border border-zinc-200 dark:border-zinc-800 text-xs font-mono text-zinc-800 dark:text-zinc-200 overflow-x-auto">
              {JSON.stringify(decoded.header, null, 2)}
            </pre>
          </div>

          {/* Payload Panel */}
          <div className="p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-indigo-400" />
                <h3 className="text-sm font-bold text-zinc-900 dark:text-white">
                  Payload (Claims)
                </h3>
              </div>
              <CopyButton value={JSON.stringify(decoded.payload, null, 2)} />
            </div>

            {/* Expiration Status Pill */}
            {decoded.isExpired !== null && (
              <div
                className={`flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-semibold border ${
                  decoded.isExpired
                    ? 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20'
                    : 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20'
                }`}
              >
                {decoded.isExpired ? (
                  <>
                    <AlertTriangle className="w-4 h-4 text-rose-500" />
                    <span>Token Expired on: {decoded.expiresAt?.toLocaleString()}</span>
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                    <span>Token is Active (Expires: {decoded.expiresAt?.toLocaleString()})</span>
                  </>
                )}
              </div>
            )}

            <pre className="p-3.5 rounded-xl bg-zinc-50 dark:bg-zinc-950/80 border border-zinc-200 dark:border-zinc-800 text-xs font-mono text-zinc-800 dark:text-zinc-200 overflow-x-auto">
              {JSON.stringify(decoded.payload, null, 2)}
            </pre>
          </div>
        </div>
      )}
    </div>
  )
}
