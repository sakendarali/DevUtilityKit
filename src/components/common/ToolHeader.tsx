import React from 'react'
import { ToolItem } from '@/types/tool'
import { LevelBadge, CategoryBadge } from './Badge'
import { Icon } from './Icon'
import { Star, ShieldAlert } from 'lucide-react'
import { useFavorites } from '@/context/FavoritesContext'

interface ToolHeaderProps {
  tool: ToolItem
  securityNotice?: string
  actions?: React.ReactNode
}

export const ToolHeader: React.FC<ToolHeaderProps> = ({ tool, securityNotice, actions }) => {
  const { isFavorite, toggleFavorite } = useFavorites()
  const favorite = isFavorite(tool.id)

  return (
    <div className="mb-6 pb-6 border-b border-zinc-200 dark:border-zinc-800">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-start gap-3.5">
          <div className="p-2.5 rounded-xl bg-gradient-to-br from-indigo-500/10 to-blue-500/10 border border-indigo-500/20 text-indigo-600 dark:text-indigo-400 shrink-0">
            <Icon name={tool.icon} size={24} />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-1.5">
              <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-zinc-900 dark:text-white">
                {tool.name}
              </h1>
              <LevelBadge level={tool.level} />
              <CategoryBadge category={tool.category} />
            </div>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 max-w-2xl">
              {tool.description}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-center">
          {actions}
          <button
            onClick={() => toggleFavorite(tool.id)}
            className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border transition-all ${
              favorite
                ? 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/30'
                : 'bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-850 dark:hover:bg-zinc-800 text-zinc-600 dark:text-zinc-300 border-zinc-200 dark:border-zinc-700'
            }`}
            title={favorite ? 'Remove from favorites' : 'Add to favorites'}
          >
            <Star className={`w-4 h-4 ${favorite ? 'fill-amber-400 text-amber-500' : ''}`} />
            <span>{favorite ? 'Favorited' : 'Favorite'}</span>
          </button>
        </div>
      </div>

      {securityNotice && (
        <div className="mt-4 flex items-start gap-2.5 p-3 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-800 dark:text-amber-300 text-xs">
          <ShieldAlert className="w-4 h-4 shrink-0 text-amber-600 dark:text-amber-400 mt-0.5" />
          <div className="leading-relaxed">{securityNotice}</div>
        </div>
      )}
    </div>
  )
}
