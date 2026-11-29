import React from 'react'
import { Link } from 'react-router-dom'
import { TOOLS } from '@/data/tools'
import { CATEGORIES } from '@/data/categories'
import { StatCard } from '@/components/dashboard/StatCard'
import { ToolCard } from '@/components/dashboard/ToolCard'
import { useFavorites } from '@/context/FavoritesContext'
import { useHistory } from '@/context/HistoryContext'
import {
  Wrench,
  FolderTree,
  Star,
  ShieldCheck,
  Flame,
  Clock,
  Sparkles,
  ArrowRight,
} from 'lucide-react'

export const DashboardPage: React.FC = () => {
  const { favorites } = useFavorites()
  const { recentTools } = useHistory()

  const popularTools = TOOLS.filter((t) => t.popular)
  const featuredTools = TOOLS.filter((t) => t.featured)
  const recentToolItems = recentTools
    .map((r) => TOOLS.find((t) => t.id === r.toolId))
    .filter(Boolean) as typeof TOOLS

  return (
    <div className="space-y-10 animate-in fade-in duration-200">
      {/* Hero Welcome Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-900/40 via-blue-900/20 to-purple-900/30 border border-indigo-500/20 p-6 sm:p-8">
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>DevUtilityKit 1.0 — Free & Open Source</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white mb-2">
            The Complete All-in-One Developer Tools Suite
          </h1>
          <p className="text-sm sm:text-base text-zinc-300 leading-relaxed mb-6">
            Instant, high-performance developer utilities running 100% locally in your browser.
            Zero latency, zero tracking, and no sensitive credentials sent to remote servers.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/tools"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold shadow-lg shadow-indigo-600/30 transition-all"
            >
              <span>Explore All 21 Tools</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/favorites"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-white text-sm font-semibold border border-white/10 backdrop-blur-md transition-all"
            >
              <Star className="w-4 h-4 text-amber-400" />
              <span>My Favorites ({favorites.length})</span>
            </Link>
          </div>
        </div>

        {/* Ambient glow decoration */}
        <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-indigo-500/15 rounded-full blur-3xl pointer-events-none" />
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="TOTAL TOOLS"
          value={TOOLS.length}
          description="Across 3 skill levels"
          icon={Wrench}
          colorClass="bg-blue-500/10 text-blue-500 border border-blue-500/20"
        />
        <StatCard
          title="CATEGORIES"
          value={CATEGORIES.length}
          description="Formatting, Network, Crypto & more"
          icon={FolderTree}
          colorClass="bg-purple-500/10 text-purple-500 border border-purple-500/20"
        />
        <StatCard
          title="SAVED FAVORITES"
          value={favorites.length}
          description="Fast access shortcuts"
          icon={Star}
          colorClass="bg-amber-500/10 text-amber-500 border border-amber-500/20"
        />
        <StatCard
          title="CLIENT SECURITY"
          value="100%"
          description="Zero external data telemetry"
          icon={ShieldCheck}
          colorClass="bg-emerald-500/10 text-emerald-500 border border-emerald-500/20"
        />
      </div>

      {/* Popular Tools Section */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Flame className="w-5 h-5 text-rose-500" />
            <h2 className="text-lg sm:text-xl font-bold text-zinc-900 dark:text-white">
              Popular Utilities
            </h2>
          </div>
          <Link
            to="/tools"
            className="text-xs sm:text-sm font-medium text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1"
          >
            <span>View All</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {popularTools.slice(0, 8).map((tool) => (
            <ToolCard key={tool.id} tool={tool} />
          ))}
        </div>
      </section>

      {/* Recently Used (if any) */}
      {recentToolItems.length > 0 && (
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-cyan-500" />
              <h2 className="text-lg sm:text-xl font-bold text-zinc-900 dark:text-white">
                Recently Used
              </h2>
            </div>
            <Link
              to="/recent"
              className="text-xs sm:text-sm font-medium text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1"
            >
              <span>History</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {recentToolItems.slice(0, 4).map((tool) => (
              <ToolCard key={tool.id} tool={tool} />
            ))}
          </div>
        </section>
      )}

      {/* Categories Grid */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <FolderTree className="w-5 h-5 text-indigo-500" />
            <h2 className="text-lg sm:text-xl font-bold text-zinc-900 dark:text-white">
              Tool Categories
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {CATEGORIES.map((cat) => {
            const count = TOOLS.filter((t) => t.category === cat.id).length
            return (
              <Link
                key={cat.id}
                to={`/category/${cat.id}`}
                className="group p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 hover:border-indigo-500/40 transition-all shadow-xs hover:shadow-md"
              >
                <div className="flex items-center justify-between mb-3">
                  <div
                    className={`w-10 h-10 rounded-xl bg-gradient-to-tr ${cat.color} flex items-center justify-center text-white shadow-sm`}
                  >
                    <FolderTree className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-mono px-2 py-0.5 rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400">
                    {count} tools
                  </span>
                </div>
                <h3 className="text-sm font-semibold text-zinc-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                  {cat.name}
                </h3>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1 line-clamp-2">
                  {cat.description}
                </p>
              </Link>
            )
          })}
        </div>
      </section>

      {/* Featured Tools Grid */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-amber-500" />
            <h2 className="text-lg sm:text-xl font-bold text-zinc-900 dark:text-white">
              Featured Tools
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {featuredTools.map((tool) => (
            <ToolCard key={tool.id} tool={tool} />
          ))}
        </div>
      </section>
    </div>
  )
}
