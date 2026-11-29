import { CategoryItem } from '@/types/tool'

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'formatting',
    name: 'Formatters & Beautifiers',
    description: 'Format, validate, beautify and minify code and markup',
    icon: 'Code2',
    color: 'from-blue-500 to-indigo-600',
  },
  {
    id: 'encoding',
    name: 'Encoders & Decoders',
    description: 'Encode, decode and transform data formats securely',
    icon: 'Binary',
    color: 'from-emerald-500 to-teal-600',
  },
  {
    id: 'generators',
    name: 'Generators & Hashes',
    description: 'Generate cryptographic hashes, UUIDs, and keys',
    icon: 'Sparkles',
    color: 'from-purple-500 to-pink-600',
  },
  {
    id: 'converters',
    name: 'Converters & Parsers',
    description: 'Convert between timestamps, JSON, CSV, CRON, and URLs',
    icon: 'RefreshCw',
    color: 'from-amber-500 to-orange-600',
  },
  {
    id: 'web-network',
    name: 'Web & Network',
    description: 'Test REST APIs, WebSockets, HTTP headers, and URL routes',
    icon: 'Globe',
    color: 'from-cyan-500 to-blue-600',
  },
  {
    id: 'text',
    name: 'Text & Regex',
    description: 'Manipulate strings, convert casing, and evaluate regular expressions',
    icon: 'FileText',
    color: 'from-rose-500 to-red-600',
  },
  {
    id: 'security',
    name: 'Security & Tokens',
    description: 'Inspect JWT tokens, calculate hashes, and verify structures locally',
    icon: 'Shield',
    color: 'from-violet-500 to-purple-600',
  },
]
