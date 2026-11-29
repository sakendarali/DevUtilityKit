import React, { useState } from 'react'
import { Send, Clock, Plus, Trash2, ShieldAlert, History, ArrowRight } from 'lucide-react'
import { CopyButton } from '@/components/common/CopyButton'
import { useToast } from '@/context/ToastContext'

interface HeaderItem {
  key: string
  value: string
  enabled: boolean
}

interface QueryItem {
  key: string
  value: string
  enabled: boolean
}

interface HistoryItem {
  id: string
  method: string
  url: string
  status: number
  time: number
  date: string
}

export const ApiTesterTool: React.FC = () => {
  const [method, setMethod] = useState<'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'>('GET')
  const [url, setUrl] = useState<string>('https://jsonplaceholder.typicode.com/posts/1')
  const [headers, setHeaders] = useState<HeaderItem[]>([
    { key: 'Content-Type', value: 'application/json', enabled: true },
    { key: 'Accept', value: 'application/json', enabled: true },
  ])
  const [queryParams, setQueryParams] = useState<QueryItem[]>([])
  const [body, setBody] = useState<string>('{\n  "title": "foo",\n  "body": "bar",\n  "userId": 1\n}')
  const [activeTab, setActiveTab] = useState<'params' | 'headers' | 'body'>('params')

  // Response state
  const [loading, setLoading] = useState<boolean>(false)
  const [responseStatus, setResponseStatus] = useState<number | null>(null)
  const [responseStatusText, setResponseStatusText] = useState<string>('')
  const [responseHeaders, setResponseHeaders] = useState<[string, string][]>([])
  const [responseBody, setResponseBody] = useState<string>('')
  const [responseTimeMs, setResponseTimeMs] = useState<number | null>(null)
  const [responseError, setResponseError] = useState<string | null>(null)

  // Request History
  const [history, setHistory] = useState<HistoryItem[]>([])
  const { showToast } = useToast()

  const handleSend = async () => {
    if (!url.trim()) {
      showToast('Please enter a target URL', 'error')
      return
    }

    setLoading(true)
    setResponseError(null)

    // Build query params
    let finalUrl = url.trim()
    const activeParams = queryParams.filter((p) => p.enabled && p.key.trim())
    if (activeParams.length > 0) {
      const search = new URLSearchParams()
      activeParams.forEach((p) => search.append(p.key.trim(), p.value))
      finalUrl += (finalUrl.includes('?') ? '&' : '?') + search.toString()
    }

    // Build headers
    const reqHeaders: Record<string, string> = {}
    headers.filter((h) => h.enabled && h.key.trim()).forEach((h) => {
      reqHeaders[h.key.trim()] = h.value
    })

    const startTime = performance.now()
    try {
      const options: RequestInit = {
        method,
        headers: reqHeaders,
      }
      if (['POST', 'PUT', 'PATCH'].includes(method) && body.trim()) {
        options.body = body
      }

      const res = await fetch(finalUrl, options)
      const duration = Math.round(performance.now() - startTime)

      setResponseStatus(res.status)
      setResponseStatusText(res.statusText)
      setResponseTimeMs(duration)

      // Collect headers
      const resHeadersList: [string, string][] = []
      res.headers.forEach((v, k) => {
        resHeadersList.push([k, v])
      })
      setResponseHeaders(resHeadersList)

      // Try parsing JSON or text
      const text = await res.text()
      try {
        const json = JSON.parse(text)
        setResponseBody(JSON.stringify(json, null, 2))
      } catch {
        setResponseBody(text)
      }

      // Add to history
      const historyEntry: HistoryItem = {
        id: Math.random().toString(36).substring(2, 9),
        method,
        url: finalUrl,
        status: res.status,
        time: duration,
        date: new Date().toLocaleTimeString(),
      }
      setHistory((prev) => [historyEntry, ...prev].slice(0, 10))
      showToast(`${method} request completed with status ${res.status}`, 'success')
    } catch (err: any) {
      const duration = Math.round(performance.now() - startTime)
      setResponseTimeMs(duration)
      setResponseStatus(0)
      setResponseStatusText('Network/CORS Error')
      setResponseError(
        `Request Failed: ${err.message || 'CORS / Network Error'}. Note: Browsers block cross-origin requests unless the remote server includes 'Access-Control-Allow-Origin: *' headers.`
      )
      setResponseBody('')
      setResponseHeaders([])
      showToast('Request blocked by CORS or Network failure', 'error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      {/* CORS Notice Banner */}
      <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-900 dark:text-amber-200 text-xs sm:text-sm flex items-start gap-3">
        <ShieldAlert className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
        <div className="space-y-1">
          <p className="font-bold">Browser CORS Restrictions Notice</p>
          <p className="text-xs text-amber-800 dark:text-amber-300 leading-relaxed">
            Requests are sent directly from your browser client using the standard Fetch API.
            Browsers strictly enforce Cross-Origin Resource Sharing (CORS). External endpoints that
            do not return permissive `Access-Control-Allow-Origin` headers cannot be accessed from a web app.
            Try testing against CORS-enabled public APIs (such as JSONPlaceholder, httpbin, GitHub REST API).
          </p>
        </div>
      </div>

      {/* URL & Method Input Bar */}
      <div className="p-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-xs flex flex-col sm:flex-row gap-2">
        <select
          value={method}
          onChange={(e) => setMethod(e.target.value as any)}
          className={`px-3 py-2 text-xs sm:text-sm font-bold font-mono rounded-xl border focus:outline-none ${
            method === 'GET'
              ? 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/30'
              : method === 'POST'
              ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/30'
              : method === 'PUT' || method === 'PATCH'
              ? 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/30'
              : 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/30'
          }`}
        >
          <option value="GET">GET</option>
          <option value="POST">POST</option>
          <option value="PUT">PUT</option>
          <option value="PATCH">PATCH</option>
          <option value="DELETE">DELETE</option>
        </select>

        <input
          type="text"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="https://api.example.com/v1/resource"
          className="flex-1 px-3.5 py-2 text-xs sm:text-sm font-mono rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 focus:outline-none"
        />

        <button
          onClick={handleSend}
          disabled={loading}
          className="inline-flex items-center justify-center gap-2 px-5 py-2 text-xs sm:text-sm font-semibold rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white shadow-xs transition-colors disabled:opacity-50"
        >
          <Send className="w-4 h-4" />
          <span>{loading ? 'Sending...' : 'Send Request'}</span>
        </button>
      </div>

      {/* Request Configuration Tabs */}
      <div className="p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-xs space-y-4">
        {/* Tab Buttons */}
        <div className="flex items-center gap-2 border-b border-zinc-100 dark:border-zinc-800 pb-3 text-xs font-semibold">
          <button
            onClick={() => setActiveTab('params')}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              activeTab === 'params'
                ? 'bg-zinc-100 dark:bg-zinc-800 text-indigo-600 dark:text-indigo-400'
                : 'text-zinc-500 hover:text-zinc-900 dark:hover:text-white'
            }`}
          >
            Query Params ({queryParams.length})
          </button>
          <button
            onClick={() => setActiveTab('headers')}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              activeTab === 'headers'
                ? 'bg-zinc-100 dark:bg-zinc-800 text-indigo-600 dark:text-indigo-400'
                : 'text-zinc-500 hover:text-zinc-900 dark:hover:text-white'
            }`}
          >
            Headers ({headers.length})
          </button>
          {['POST', 'PUT', 'PATCH'].includes(method) && (
            <button
              onClick={() => setActiveTab('body')}
              className={`px-3 py-1.5 rounded-lg transition-all ${
                activeTab === 'body'
                  ? 'bg-zinc-100 dark:bg-zinc-800 text-indigo-600 dark:text-indigo-400'
                  : 'text-zinc-500 hover:text-zinc-900 dark:hover:text-white'
              }`}
            >
              JSON Body
            </button>
          )}
        </div>

        {/* Query Params Tab */}
        {activeTab === 'params' && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs text-zinc-500">Key-Value Query Parameters</span>
              <button
                onClick={() => setQueryParams([...queryParams, { key: '', value: '', enabled: true }])}
                className="inline-flex items-center gap-1 text-xs text-indigo-600 dark:text-indigo-400 hover:underline"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Param</span>
              </button>
            </div>

            {queryParams.length === 0 ? (
              <p className="text-xs text-zinc-400 italic">No query parameters configured.</p>
            ) : (
              <div className="space-y-2">
                {queryParams.map((p, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={p.enabled}
                      onChange={(e) => {
                        const copy = [...queryParams]
                        copy[idx].enabled = e.target.checked
                        setQueryParams(copy)
                      }}
                      className="rounded border-zinc-300 text-indigo-600"
                    />
                    <input
                      type="text"
                      value={p.key}
                      onChange={(e) => {
                        const copy = [...queryParams]
                        copy[idx].key = e.target.value
                        setQueryParams(copy)
                      }}
                      placeholder="Key"
                      className="w-1/3 px-3 py-1.5 text-xs font-mono rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100"
                    />
                    <input
                      type="text"
                      value={p.value}
                      onChange={(e) => {
                        const copy = [...queryParams]
                        copy[idx].value = e.target.value
                        setQueryParams(copy)
                      }}
                      placeholder="Value"
                      className="flex-1 px-3 py-1.5 text-xs font-mono rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100"
                    />
                    <button
                      onClick={() => setQueryParams(queryParams.filter((_, i) => i !== idx))}
                      className="p-1.5 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/30 rounded-lg"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Headers Tab */}
        {activeTab === 'headers' && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs text-zinc-500">Custom Request Headers</span>
              <button
                onClick={() => setHeaders([...headers, { key: '', value: '', enabled: true }])}
                className="inline-flex items-center gap-1 text-xs text-indigo-600 dark:text-indigo-400 hover:underline"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Header</span>
              </button>
            </div>

            <div className="space-y-2">
              {headers.map((h, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={h.enabled}
                    onChange={(e) => {
                      const copy = [...headers]
                      copy[idx].enabled = e.target.checked
                      setHeaders(copy)
                    }}
                    className="rounded border-zinc-300 text-indigo-600"
                  />
                  <input
                    type="text"
                    value={h.key}
                    onChange={(e) => {
                      const copy = [...headers]
                      copy[idx].key = e.target.value
                      setHeaders(copy)
                    }}
                    placeholder="Header Name"
                    className="w-1/3 px-3 py-1.5 text-xs font-mono rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100"
                  />
                  <input
                    type="text"
                    value={h.value}
                    onChange={(e) => {
                      const copy = [...headers]
                      copy[idx].value = e.target.value
                      setHeaders(copy)
                    }}
                    placeholder="Header Value"
                    className="flex-1 px-3 py-1.5 text-xs font-mono rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100"
                  />
                  <button
                    onClick={() => setHeaders(headers.filter((_, i) => i !== idx))}
                    className="p-1.5 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/30 rounded-lg"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Body Tab */}
        {activeTab === 'body' && (
          <div>
            <textarea
              value={body}
              onChange={(e) => setBody(e.target.value)}
              rows={6}
              className="w-full p-3 font-mono text-xs sm:text-sm rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 focus:outline-none"
            />
          </div>
        )}
      </div>

      {/* Response Display */}
      {(responseStatus !== null || responseError) && (
        <div className="p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-xs space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-100 dark:border-zinc-800 pb-3">
            <div className="flex items-center gap-3">
              <span className="text-xs font-bold uppercase tracking-wider text-zinc-500 font-mono">
                Response
              </span>
              {responseStatus !== null && (
                <span
                  className={`px-2.5 py-0.5 rounded-full text-xs font-bold font-mono border ${
                    responseStatus >= 200 && responseStatus < 300
                      ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20'
                      : responseStatus >= 400
                      ? 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20'
                      : 'bg-zinc-500/10 text-zinc-400 border-zinc-500/20'
                  }`}
                >
                  {responseStatus} {responseStatusText}
                </span>
              )}
              {responseTimeMs !== null && (
                <span className="flex items-center gap-1 text-xs font-mono text-zinc-400">
                  <Clock className="w-3.5 h-3.5" />
                  {responseTimeMs} ms
                </span>
              )}
            </div>

            {responseBody && <CopyButton value={responseBody} label="Copy Body" />}
          </div>

          {responseError && (
            <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-600 dark:text-rose-400 text-xs font-mono">
              {responseError}
            </div>
          )}

          {responseBody && (
            <pre className="p-4 rounded-xl bg-zinc-50 dark:bg-zinc-950/80 border border-zinc-200 dark:border-zinc-800 text-xs font-mono text-zinc-800 dark:text-zinc-200 max-h-[400px] overflow-auto select-all leading-relaxed">
              {responseBody}
            </pre>
          )}

          {responseHeaders.length > 0 && (
            <div className="pt-2">
              <span className="text-[11px] font-mono uppercase text-zinc-400 block mb-2">
                Response Headers ({responseHeaders.length})
              </span>
              <div className="divide-y divide-zinc-100 dark:divide-zinc-800 border border-zinc-100 dark:border-zinc-800 rounded-xl overflow-hidden max-h-[180px] overflow-y-auto">
                {responseHeaders.map(([k, v], i) => (
                  <div key={i} className="flex items-center justify-between px-3 py-1.5 text-xs font-mono bg-zinc-50/50 dark:bg-zinc-900/50">
                    <span className="text-zinc-500">{k}:</span>
                    <span className="text-zinc-800 dark:text-zinc-200 truncate ml-2 max-w-md">{v}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Request History */}
      {history.length > 0 && (
        <div className="p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-xs space-y-3">
          <h3 className="text-sm font-bold text-zinc-900 dark:text-white flex items-center gap-2">
            <History className="w-4 h-4 text-indigo-500" />
            <span>Session Request History</span>
          </h3>
          <div className="divide-y divide-zinc-100 dark:divide-zinc-800">
            {history.map((h) => (
              <div
                key={h.id}
                onClick={() => setUrl(h.url)}
                className="flex items-center justify-between p-2.5 rounded-lg hover:bg-zinc-50 dark:hover:bg-zinc-850 cursor-pointer transition-colors text-xs font-mono"
              >
                <div className="flex items-center gap-3">
                  <span className="font-bold text-indigo-500">{h.method}</span>
                  <span className="text-zinc-700 dark:text-zinc-300 truncate max-w-xs sm:max-w-md">
                    {h.url}
                  </span>
                </div>
                <div className="flex items-center gap-3 text-zinc-400">
                  <span>{h.status}</span>
                  <span>{h.time}ms</span>
                  <span>{h.date}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
