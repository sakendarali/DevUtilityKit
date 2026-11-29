import React from 'react'
import { ToolLevel, ToolCategory } from '@/types/tool'

interface LevelBadgeProps {
  level: ToolLevel
}

export const LevelBadge: React.FC<LevelBadgeProps> = ({ level }) => {
  const styles: Record<ToolLevel, string> = {
    beginner: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20',
    intermediate: 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20',
    advanced: 'bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20',
  }

  const labels: Record<ToolLevel, string> = {
    beginner: 'Beginner',
    intermediate: 'Intermediate',
    advanced: 'Advanced',
  }

  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold border ${styles[level]}`}
    >
      {labels[level]}
    </span>
  )
}

interface CategoryBadgeProps {
  category: ToolCategory
}

export const CategoryBadge: React.FC<CategoryBadgeProps> = ({ category }) => {
  const labels: Record<ToolCategory, string> = {
    formatting: 'Formatting',
    encoding: 'Encoding',
    generators: 'Generators',
    'web-network': 'Web & Network',
    converters: 'Converters',
    text: 'Text',
    security: 'Security',
  }

  return (
    <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-700">
      {labels[category] || category}
    </span>
  )
}
