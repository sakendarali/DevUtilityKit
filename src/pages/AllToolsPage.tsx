import React, { useState } from 'react'
import { TOOLS } from '@/data/tools'
import { CATEGORIES } from '@/data/categories'
import { ToolCard } from '@/components/dashboard/ToolCard'
import { ToolLevel, ToolCategory } from '@/types/tool'
import { Search, Filter, RotateCcw } from 'lucide-react'

export const AllToolsPage: React.FC = () => {
  const [search, setSearch] = useState('')
  const [selectedLevel, setSelectedLevel] = useState<ToolLevel | 'all'>('all')
  const [selectedCategory, setSelectedCategory] = useState<ToolCategory | 'all'>('all')
  const [sortBy, setSortBy] = useState<'name' | 'popular' | 'level'>('popular')

  const filtered = TOOLS.filter((tool) => {
    // Level filter
    if (selectedLevel !== 'all' && tool.level !== selectedLevel) return false
    // Category filter
    if (selectedCategory !== 'all' && tool.category !== selectedCategory) return false
    // Search query
    if (search.trim()) {
      const q = search.toLowerCase()
      const match =
        tool.name.toLowerCase().includes(q) ||
        tool.description.toLowerCase().includes(q) ||
        tool.category.toLowerCase().includes(q) ||
        tool.tags.some((t) => t.toLowerCase().includes(q))
      if (!match) return false
    }
    return true
  }).sort((a, b) => {
    if (sortBy === 'name') {
      return a.name.localeCompare(b.name)
    }
    if (sortBy === 'popular') {
      return (b.popular ? 1 : 0) - (a.popular ? 1 : 0)
    }
    if (sortBy === 'level') {
      const order: Record<ToolLevel, number> = { beginner: 1, intermediate: 2, advanced: 3 }
      return order[a.level] - order[b.level]
    }
    return 0
  })

  const resetFilters = () => {
    setSearch('')
    setSelectedLevel('all')
    setSelectedCategory('all')
    setSortBy('popular')
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-white">
          All Developer Tools
        </h1>
        <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
          Browse our complete catalog of {TOOLS.length} production-grade local developer utilities.
        </p>
      </div>

      {/* Filter and Search Bar */}
      <div className="p-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row gap-3">
          {/* Search box */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-3" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search tools by name, tag, or function..."
              className="w-full pl-10 pr-4 py-2 text-sm rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            />
          </div>

          {/* Sort By */}
          <div className="flex items-center gap-2">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="px-3 py-2 text-xs sm:text-sm rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 focus:outline-none"
            >
              <option value="popular">Sort: Popular First</option>
              <option value="name">Sort: Name (A-Z)</option>
              <option value="level">Sort: Complexity Level</option>
            </select>

            {(search || selectedLevel !== 'all' || selectedCategory !== 'all') && (
              <button
                onClick={resetFilters}
                className="p-2 rounded-xl text-zinc-500 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-800"
                title="Reset filters"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Level pills & Category filter */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-zinc-100 dark:border-zinc-800/80">
          {/* Level Tabs */}
          <div className="flex items-center gap-1.5 p-1 rounded-xl bg-zinc-100 dark:bg-zinc-800 text-xs">
            {(['all', 'beginner', 'intermediate', 'advanced'] as const).map((lvl) => (
              <button
                key={lvl}
                onClick={() => setSelectedLevel(lvl)}
                className={`px-3 py-1 rounded-lg font-medium capitalize transition-all ${
                  selectedLevel === lvl
                    ? 'bg-white dark:bg-zinc-700 text-zinc-900 dark:text-white shadow-xs'
                    : 'text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-200'
                }`}
              >
                {lvl}
              </button>
            ))}
          </div>

          {/* Category Dropdown */}
          <div className="flex items-center gap-2">
            <Filter className="w-3.5 h-3.5 text-zinc-400" />
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value as any)}
              className="px-3 py-1.5 text-xs rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 focus:outline-none"
            >
              <option value="all">All Categories ({TOOLS.length})</option>
              {CATEGORIES.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Tools Grid */}
      {filtered.length === 0 ? (
        <div className="p-12 text-center rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900">
          <p className="text-base font-semibold text-zinc-900 dark:text-white">No tools found</p>
          <p className="text-xs text-zinc-500 mt-1">Try adjusting your search criteria or resetting filters.</p>
          <button
            onClick={resetFilters}
            className="mt-4 px-4 py-2 text-xs font-semibold rounded-xl bg-indigo-600 text-white hover:bg-indigo-500 transition-colors"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filtered.map((tool) => (
            <ToolCard key={tool.id} tool={tool} />
          ))}
        </div>
      )}
    </div>
  )
}
