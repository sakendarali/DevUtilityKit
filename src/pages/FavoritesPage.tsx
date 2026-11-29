import React from 'react'
import { Link } from 'react-router-dom'
import { TOOLS } from '@/data/tools'
import { ToolCard } from '@/components/dashboard/ToolCard'
import { useFavorites } from '@/context/FavoritesContext'
import { Star, Trash2, ArrowRight } from 'lucide-react'

export const FavoritesPage: React.FC = () => {
  const { favorites, clearFavorites } = useFavorites()
  const favoriteTools = TOOLS.filter((tool) => favorites.includes(tool.id))

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Star className="w-6 h-6 text-amber-500 fill-amber-400" />
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-white">
              Favorite Utilities
            </h1>
          </div>
          <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
            Fast access shortcuts to the tools you use most frequently.
          </p>
        </div>

        {favoriteTools.length > 0 && (
          <button
            onClick={clearFavorites}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-xl text-rose-600 dark:text-rose-400 border border-rose-200 dark:border-rose-900/50 hover:bg-rose-50 dark:hover:bg-rose-950/30 transition-colors self-start sm:self-center"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Clear Favorites</span>
          </button>
        )}
      </div>

      {favoriteTools.length === 0 ? (
        <div className="p-12 text-center rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900">
          <Star className="w-12 h-12 text-zinc-300 dark:text-zinc-700 mx-auto mb-3" />
          <h2 className="text-base font-semibold text-zinc-900 dark:text-white">No favorites saved yet</h2>
          <p className="text-xs text-zinc-500 max-w-sm mx-auto mt-1 mb-5">
            Click the star icon on any tool card or tool page to pin it here for instant access.
          </p>
          <Link
            to="/tools"
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-xl bg-indigo-600 text-white hover:bg-indigo-500 transition-colors"
          >
            <span>Explore All Tools</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {favoriteTools.map((tool) => (
            <ToolCard key={tool.id} tool={tool} />
          ))}
        </div>
      )}
    </div>
  )
}
