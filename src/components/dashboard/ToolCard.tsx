import React from 'react'
import { Link } from 'react-router-dom'
import { ToolItem } from '@/types/tool'
import { LevelBadge, CategoryBadge } from '@/components/common/Badge'
import { Icon } from '@/components/common/Icon'
import { Star, ArrowRight } from 'lucide-react'
import { useFavorites } from '@/context/FavoritesContext'

interface ToolCardProps {
  tool: ToolItem
}

export const ToolCard: React.FC<ToolCardProps> = ({ tool }) => {
  const { isFavorite, toggleFavorite } = useFavorites()
  const favorite = isFavorite(tool.id)

  return (
    <div className="group relative flex flex-col justify-between p-5 rounded-2xl border border-zinc-200/80 dark:border-zinc-800/80 bg-white dark:bg-zinc-900/60 hover:bg-zinc-50 dark:hover:bg-zinc-850/80 hover:border-indigo-500/30 dark:hover:border-indigo-500/30 shadow-sm hover:shadow-md transition-all duration-200">
      <div>
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="p-2.5 rounded-xl bg-zinc-100 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 group-hover:bg-indigo-500/10 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 group-hover:border-indigo-500/20 border border-transparent transition-all">
            <Icon name={tool.icon} size={22} />
          </div>
          <button
            onClick={(e) => {
              e.preventDefault()
              e.stopPropagation()
              toggleFavorite(tool.id)
            }}
            className="p-1.5 rounded-lg text-zinc-400 hover:text-amber-500 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
            title={favorite ? 'Remove favorite' : 'Add to favorites'}
            aria-label="Toggle favorite"
          >
            <Star className={`w-4 h-4 ${favorite ? 'fill-amber-400 text-amber-500' : ''}`} />
          </button>
        </div>

        <Link to={tool.path} className="focus:outline-none">
          <h3 className="text-base font-semibold text-zinc-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors flex items-center gap-1.5 mb-1.5">
            {tool.name}
            {tool.featured && (
              <span className="inline-block w-2 h-2 rounded-full bg-indigo-500" title="Featured Tool" />
            )}
          </h3>
          <p className="text-xs text-zinc-600 dark:text-zinc-400 line-clamp-2 leading-relaxed mb-4">
            {tool.description}
          </p>
        </Link>
      </div>

      <div className="flex items-center justify-between pt-3 border-t border-zinc-100 dark:border-zinc-800/60 mt-auto">
        <div className="flex items-center gap-1.5">
          <LevelBadge level={tool.level} />
          <CategoryBadge category={tool.category} />
        </div>
        <Link
          to={tool.path}
          className="text-xs font-medium text-zinc-500 dark:text-zinc-400 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 flex items-center gap-1 transition-colors"
        >
          <span>Open</span>
          <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-0.5 transition-transform" />
        </Link>
      </div>
    </div>
  )
}
