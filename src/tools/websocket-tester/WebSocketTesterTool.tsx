import React, { useState, useEffect, useRef } from 'react'
import { Radio, Send, Play, Pause, Trash2, ArrowDownLeft, ArrowUpRight, Copy } from 'lucide-react'
import { CopyButton } from '@/components/common/CopyButton'
import { useToast } from '@/context/ToastContext'

interface WsMessage {
  id: string
  direction: 'in' | 'out'
  data: string
  timestamp: string
}

export const WebSocketTesterTool: React.FC = () => {
  const [url, setUrl] = useState<string>('wss://echo.websocket.events')
  const [status, setStatus] = useState<'disconnected' | 'connecting' | 'connected' | 'error'>('disconnected')
  const [messageInput, setMessageInput] = useState<string>('{\n  "message": "Hello from DevUtilityKit!"\n}')
  const [messages, setMessages] = useState<WsMessage[]>([])
  const wsRef = useRef<WebSocket | null>(null)
  const { showToast } = useToast()

  const handleConnect = () => {
    if (!url.trim()) return

    setStatus('connecting')
    try {
      const socket = new WebSocket(url.trim())
      wsRef.current = socket

      socket.onopen = () => {
        setStatus('connected')
        showToast('WebSocket connection established!', 'success')
      }

      socket.onmessage = (event) => {
        const newMsg: WsMessage = {
          id: Math.random().toString(36).substring(2, 9),
          direction: 'in',
          data: event.data,
          timestamp: new Date().toLocaleTimeString(),
        }
        setMessages((prev) => [newMsg, ...prev])
      }

      socket.onerror = (err) => {
        setStatus('error')
        showToast('WebSocket connection error', 'error')
      }

      socket.onclose = () => {
        setStatus('disconnected')
      }
    } catch (err: any) {
      setStatus('error')
      showToast('Failed to initialize WebSocket: ' + err.message, 'error')
    }
  }

  const handleDisconnect = () => {
    if (wsRef.current) {
      wsRef.current.close()
      wsRef.current = null
    }
    setStatus('disconnected')
    showToast('WebSocket disconnected', 'info')
  }

  const handleSendMessage = () => {
    if (!wsRef.current || status !== 'connected' || !messageInput.trim()) return

    try {
      wsRef.current.send(messageInput)
      const newMsg: WsMessage = {
        id: Math.random().toString(36).substring(2, 9),
        direction: 'out',
        data: messageInput,
        timestamp: new Date().toLocaleTimeString(),
      }
      setMessages((prev) => [newMsg, ...prev])
      showToast('Message sent to socket', 'success')
    } catch (err: any) {
      showToast('Failed to send message: ' + err.message, 'error')
    }
  }

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (wsRef.current) {
        wsRef.current.close()
      }
    }
  }, [])

  return (
    <div className="space-y-6">
      {/* Endpoint Bar */}
      <div className="p-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-xs flex flex-col sm:flex-row gap-3">
        <div className="flex-1 flex items-center gap-2">
          <input
            type="text"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            disabled={status === 'connected' || status === 'connecting'}
            placeholder="wss://echo.websocket.events"
            className="w-full px-3.5 py-2 text-xs sm:text-sm font-mono rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-2">
          {status === 'connected' || status === 'connecting' ? (
            <button
              onClick={handleDisconnect}
              className="px-4 py-2 text-xs font-semibold rounded-xl bg-rose-600 hover:bg-rose-500 text-white transition-colors"
            >
              Disconnect
            </button>
          ) : (
            <button
              onClick={handleConnect}
              className="px-4 py-2 text-xs font-semibold rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white transition-colors flex items-center gap-1.5"
            >
              <Play className="w-3.5 h-3.5" />
              <span>Connect</span>
            </button>
          )}

          {/* Connection Status Badge */}
          <div
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border ${
              status === 'connected'
                ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20'
                : status === 'connecting'
                ? 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20'
                : status === 'error'
                ? 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20'
                : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-500 border-zinc-200 dark:border-zinc-700'
            }`}
          >
            <span
              className={`w-2 h-2 rounded-full ${
                status === 'connected'
                  ? 'bg-emerald-500 animate-pulse'
                  : status === 'connecting'
                  ? 'bg-amber-500 animate-spin'
                  : status === 'error'
                  ? 'bg-rose-500'
                  : 'bg-zinc-400'
              }`}
            />
            <span className="capitalize">{status}</span>
          </div>
        </div>
      </div>

      {/* Message Composer & Stream Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Message Input Box */}
        <div className="p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <label className="text-xs font-semibold uppercase tracking-wider text-zinc-500 font-mono">
              Message Payload (Text or JSON)
            </label>
            <button
              onClick={() => setMessageInput('{\n  "event": "ping",\n  "timestamp": ' + Date.now() + '\n}')}
              className="text-xs text-indigo-600 dark:text-indigo-400 hover:underline"
            >
              Ping Sample
            </button>
          </div>

          <textarea
            value={messageInput}
            onChange={(e) => setMessageInput(e.target.value)}
            rows={8}
            className="w-full p-3 font-mono text-xs sm:text-sm rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 focus:outline-none"
          />

          <button
            onClick={handleSendMessage}
            disabled={status !== 'connected'}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white shadow-xs transition-colors disabled:opacity-40"
          >
            <Send className="w-4 h-4" />
            <span>Send Message</span>
          </button>
        </div>

        {/* Live Duplex Message Log */}
        <div className="p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-xs space-y-3 flex flex-col">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500 font-mono">
              Live Message Stream ({messages.length})
            </span>
            {messages.length > 0 && (
              <button
                onClick={() => setMessages([])}
                className="text-xs text-rose-500 hover:underline flex items-center gap-1"
              >
                <Trash2 className="w-3 h-3" />
                <span>Clear</span>
              </button>
            )}
          </div>

          <div className="flex-1 divide-y divide-zinc-100 dark:divide-zinc-800 overflow-y-auto max-h-[300px] border border-zinc-100 dark:border-zinc-800 rounded-xl">
            {messages.length === 0 ? (
              <div className="p-8 text-center text-zinc-400 text-xs italic">
                No messages yet. Connect to a WebSocket and send a message.
              </div>
            ) : (
              messages.map((m) => (
                <div key={m.id} className="p-3 text-xs font-mono space-y-1 hover:bg-zinc-50 dark:hover:bg-zinc-850/50">
                  <div className="flex items-center justify-between text-[11px]">
                    <span
                      className={`inline-flex items-center gap-1 font-bold ${
                        m.direction === 'in' ? 'text-emerald-500' : 'text-indigo-500'
                      }`}
                    >
                      {m.direction === 'in' ? (
                        <>
                          <ArrowDownLeft className="w-3.5 h-3.5" /> RECEIVED
                        </>
                      ) : (
                        <>
                          <ArrowUpRight className="w-3.5 h-3.5" /> SENT
                        </>
                      )}
                    </span>
                    <span className="text-zinc-400">{m.timestamp}</span>
                  </div>
                  <pre className="text-zinc-800 dark:text-zinc-200 break-all whitespace-pre-wrap">
                    {m.data}
                  </pre>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
