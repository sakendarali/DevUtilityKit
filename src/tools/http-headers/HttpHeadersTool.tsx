import React, { useState } from 'react'
import { FileSliders, Search, BookOpen, ShieldCheck, Check } from 'lucide-react'
import { CopyButton } from '@/components/common/CopyButton'

interface HeaderDef {
  name: string
  category: 'Security' | 'CORS' | 'Caching' | 'General' | 'Authentication'
  description: string
  example: string
}

const HEADER_CATALOG: HeaderDef[] = [
  {
    name: 'Content-Security-Policy',
    category: 'Security',
    description: 'Restricts resources (scripts, styles, images) that the browser is allowed to load for a given page to prevent XSS attacks.',
    example: "default-src 'self'; script-src 'self' https://trustedscripts.com",
  },
  {
    name: 'Strict-Transport-Security',
    category: 'Security',
    description: 'Forces all browser interactions to occur exclusively over HTTPS (HSTS).',
    example: 'max-age=63072000; includeSubDomains; preload',
  },
  {
    name: 'X-Content-Type-Options',
    category: 'Security',
    description: 'Prevents MIME-type sniffing by browsers, enforcing declared content types.',
    example: 'nosniff',
  },
  {
    name: 'X-Frame-Options',
    category: 'Security',
    description: 'Protects visitors against clickjacking by controlling whether the site can be rendered in an iframe.',
    example: 'DENY',
  },
  {
    name: 'Access-Control-Allow-Origin',
    category: 'CORS',
    description: 'Indicates whether the response can be shared with requesting code from the given origin.',
    example: '*',
  },
  {
    name: 'Access-Control-Allow-Methods',
    category: 'CORS',
    description: 'Specifies which HTTP methods are permitted when accessing the resource in response to a preflight request.',
    example: 'GET, POST, PUT, DELETE, OPTIONS',
  },
  {
    name: 'Cache-Control',
    category: 'Caching',
    description: 'Directives for caching mechanisms in both requests and responses to optimize performance.',
    example: 'public, max-age=31536000, immutable',
  },
  {
    name: 'ETag',
    category: 'Caching',
    description: 'Unique identifier for a specific version of a resource, enabling efficient conditional cache validation.',
    example: '"33a64df551425fcc55e4d42a148795d9f25f89d4"',
  },
  {
    name: 'Authorization',
    category: 'Authentication',
    description: 'Contains credentials for authenticating a user agent with a server.',
    example: 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
  },
]

const SAMPLE_RAW = `HTTP/2 200 OK
content-type: application/json; charset=utf-8
cache-control: public, max-age=14400, s-maxage=86400
content-security-policy: default-src 'self'
strict-transport-security: max-age=31536000; includeSubDomains
x-content-type-options: nosniff
access-control-allow-origin: *`

export const HttpHeadersTool: React.FC = () => {
  const [rawInput, setRawInput] = useState<string>(SAMPLE_RAW)
  const [catalogSearch, setCatalogSearch] = useState<string>('')

  // Parse raw headers
  const parsedHeaders = rawInput
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line.includes(':'))
    .map((line) => {
      const idx = line.indexOf(':')
      return {
        key: line.slice(0, idx).trim(),
        value: line.slice(idx + 1).trim(),
      }
    })

  const filteredCatalog = HEADER_CATALOG.filter(
    (h) =>
      h.name.toLowerCase().includes(catalogSearch.toLowerCase()) ||
      h.description.toLowerCase().includes(catalogSearch.toLowerCase()) ||
      h.category.toLowerCase().includes(catalogSearch.toLowerCase())
  )

  return (
    <div className="space-y-6">
      {/* Raw Headers Parser Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <label className="text-xs font-semibold uppercase tracking-wider text-zinc-500 font-mono">
              Raw HTTP Response Headers
            </label>
            <button
              onClick={() => setRawInput(SAMPLE_RAW)}
              className="text-xs text-indigo-600 dark:text-indigo-400 hover:underline"
            >
              Reset Sample
            </button>
          </div>
          <textarea
            value={rawInput}
            onChange={(e) => setRawInput(e.target.value)}
            placeholder="Paste raw response headers here..."
            rows={10}
            className="w-full p-3 font-mono text-xs sm:text-sm rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 focus:outline-none"
          />
        </div>

        {/* Parsed Inspection List */}
        <div className="p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500 font-mono">
              Parsed Headers ({parsedHeaders.length})
            </span>
            <CopyButton
              value={parsedHeaders.map((h) => `${h.key}: ${h.value}`).join('\n')}
              label="Copy Parsed"
            />
          </div>

          <div className="divide-y divide-zinc-100 dark:divide-zinc-800 h-[240px] overflow-y-auto">
            {parsedHeaders.map((h, i) => (
              <div key={i} className="py-2.5 text-xs font-mono space-y-0.5">
                <span className="text-indigo-600 dark:text-indigo-400 font-bold block">{h.key}</span>
                <span className="text-zinc-700 dark:text-zinc-300 break-all select-all block">
                  {h.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Header Catalog & Educational Reference */}
      <div className="p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-indigo-500" />
            <h3 className="text-base font-bold text-zinc-900 dark:text-white">
              Standard HTTP Headers Reference
            </h3>
          </div>

          <div className="relative">
            <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={catalogSearch}
              onChange={(e) => setCatalogSearch(e.target.value)}
              placeholder="Search header name or category..."
              className="pl-9 pr-3 py-1.5 text-xs rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 focus:outline-none"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredCatalog.map((h) => (
            <div
              key={h.name}
              className="p-4 rounded-xl border border-zinc-100 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-850 space-y-2"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono font-bold text-sm text-indigo-600 dark:text-indigo-400">
                  {h.name}
                </span>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-zinc-200 dark:bg-zinc-700 text-zinc-700 dark:text-zinc-300">
                  {h.category}
                </span>
              </div>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                {h.description}
              </p>
              <div className="p-2 rounded bg-zinc-100 dark:bg-zinc-900 font-mono text-[11px] text-zinc-800 dark:text-zinc-300 truncate">
                Example: {h.example}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
