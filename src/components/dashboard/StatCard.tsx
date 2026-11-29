import React from 'react'
import { LucideIcon } from 'lucide-react'

interface StatCardProps {
  title: string
  value: string | number
  description: string
  icon: LucideIcon
  colorClass: string
}

export const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  description,
  icon: IconComponent,
  colorClass,
}) => {
  return (
    <div className="p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-sm flex items-center justify-between">
      <div>
        <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-1">{title}</p>
        <p className="text-2xl font-bold text-zinc-900 dark:text-white tracking-tight">{value}</p>
        <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">{description}</p>
      </div>
      <div className={`p-3 rounded-xl ${colorClass}`}>
        <IconComponent className="w-5 h-5" />
      </div>
    </div>
  )
}
