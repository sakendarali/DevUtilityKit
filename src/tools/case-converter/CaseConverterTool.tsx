import React, { useState } from 'react'
import {
  toCamelCase,
  toPascalCase,
  toSnakeCase,
  toKebabCase,
  toConstantCase,
  toTitleCase,
  toSentenceCase,
  toDotCase,
} from '@/utils/text'
import { CopyButton } from '@/components/common/CopyButton'
import { Type, Sparkles } from 'lucide-react'

export const CaseConverterTool: React.FC = () => {
  const [input, setInput] = useState<string>('developer utility kit makes coding delightful')

  const cases = [
    { label: 'camelCase', value: toCamelCase(input), description: 'Standard JavaScript / TypeScript variable style' },
    { label: 'PascalCase', value: toPascalCase(input), description: 'React component & TypeScript class/type style' },
    { label: 'snake_case', value: toSnakeCase(input), description: 'Python, Ruby & database column convention' },
    { label: 'kebab-case', value: toKebabCase(input), description: 'URL slugs & CSS class names' },
    { label: 'CONSTANT_CASE', value: toConstantCase(input), description: 'Global constants & environment variables' },
    { label: 'Title Case', value: toTitleCase(input), description: 'Headings, titles, and book-style naming' },
    { label: 'Sentence case', value: toSentenceCase(input), description: 'Natural grammatical English sentences' },
    { label: 'UPPERCASE', value: input.toUpperCase(), description: 'All characters capitalized' },
    { label: 'lowercase', value: input.toLowerCase(), description: 'All characters in lower case' },
    { label: 'dot.case', value: toDotCase(input), description: 'Property access & Java package paths' },
  ]

  return (
    <div className="space-y-6">
      {/* Input Field */}
      <div className="p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-xs space-y-3">
        <div className="flex items-center justify-between">
          <label className="text-xs font-semibold uppercase tracking-wider text-zinc-500 font-mono">
            Input Text
          </label>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setInput('user_authentication_service')}
              className="text-xs text-indigo-600 dark:text-indigo-400 hover:underline"
            >
              Preset 1
            </button>
            <span className="text-zinc-400">•</span>
            <button
              onClick={() => setInput('GetCustomerBillingAddressById')}
              className="text-xs text-indigo-600 dark:text-indigo-400 hover:underline"
            >
              Preset 2
            </button>
          </div>
        </div>

        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type or paste any text or variable name..."
          rows={3}
          className="w-full p-3.5 text-sm font-mono rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 resize-y"
        />
      </div>

      {/* Case conversions grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {cases.map((item) => (
          <div
            key={item.label}
            className="p-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-xs flex flex-col justify-between hover:border-indigo-500/30 transition-all"
          >
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400 font-mono">
                  {item.label}
                </span>
                <CopyButton value={item.value} />
              </div>
              <p className="text-[11px] text-zinc-400 mb-2">{item.description}</p>
            </div>

            <div className="p-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-850 font-mono text-xs sm:text-sm text-zinc-900 dark:text-zinc-100 break-all select-all border border-zinc-100 dark:border-zinc-800">
              {item.value || <span className="text-zinc-400 italic">No output</span>}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
