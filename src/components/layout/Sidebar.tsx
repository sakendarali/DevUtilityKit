import React from 'react'
import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard,
  Boxes,
  Star,
  History,
  FolderTree,
  Settings,
  Info,
  ExternalLink,
  Code2,
  Binary,
  Sparkles,
  RefreshCw,
  Globe,
  FileText,
  Shield,
  X,
} from 'lucide-react'
import { useFavorites } from '@/context/FavoritesContext'
import { useHistory } from '@/context/HistoryContext'
import { TOOLS } from '@/data/tools'
import { CATEGORIES } from '@/data/categories'

interface SidebarProps {
  mobileOpen: boolean
  onCloseMobile: () => void
}

export const Sidebar: React.FC<SidebarProps> = ({ mobileOpen, onCloseMobile }) => {
  const { favorites } = useFavorites()
  const { recentTools } = useHistory()

  const categoryIcons: Record<string, React.ReactNode> = {
    formatting: <Code2 className="w-4 h-4 text-blue-500" />,
    encoding: <Binary className="w-4 h-4 text-emerald-500" />,
    generators: <Sparkles className="w-4 h-4 text-purple-500" />,
    converters: <RefreshCw className="w-4 h-4 text-amber-500" />,
    'web-network': <Globe className="w-4 h-4 text-cyan-500" />,
    text: <FileText className="w-4 h-4 text-rose-500" />,
    security: <Shield className="w-4 h-4 text-violet-500" />,
  }

  const mainNav = [
    { label: 'Dashboard', path: '/', icon: LayoutDashboard },
    { label: 'All Tools', path: '/tools', icon: Boxes, count: TOOLS.length },
    { label: 'Favorites', path: '/favorites', icon: Star, count: favorites.length },
    { label: 'Recently Used', path: '/recent', icon: History, count: recentTools.length },
  ]

  const bottomNav = [
    { label: 'Settings', path: '/settings', icon: Settings },
    { label: 'About & Security', path: '/about', icon: Info },
  ]

  return (
    <>
      {/* Mobile backdrop */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-xs lg:hidden"
          onClick={onCloseMobile}
        />
      )}

      {/* Sidebar container */}
      <aside
        className={`fixed top-0 bottom-0 left-0 z-40 w-64 max-w-[85vw] border-r border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 shadow-xl lg:shadow-none flex flex-col transition-transform duration-200 ease-in-out lg:translate-x-0 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Brand Header */}
        <div className="h-16 flex items-center justify-between px-5 border-b border-zinc-200 dark:border-zinc-800">
          <NavLink to="/" onClick={onCloseMobile} className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-600 to-blue-500 flex items-center justify-center text-white shadow-md shadow-indigo-500/20">
              <span className="font-mono font-black text-lg tracking-tighter">D/</span>
            </div>
            <div>
              <span className="font-bold text-base tracking-tight text-zinc-900 dark:text-white">
                DevUtility<span className="text-indigo-600 dark:text-indigo-400">Kit</span>
              </span>
              <span className="block text-[10px] uppercase font-mono tracking-widest text-zinc-400">
                Developer Suite
              </span>
            </div>
          </NavLink>

          <button
            onClick={onCloseMobile}
            className="lg:hidden p-1.5 rounded-lg text-zinc-500 hover:text-zinc-900 dark:hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Nav Items */}
        <div className="flex-1 overflow-y-auto px-3.5 py-4 space-y-6">
          {/* Main Navigation */}
          <div className="space-y-1">
            <div className="px-2 pb-1 text-[11px] font-semibold tracking-wider text-zinc-400 uppercase font-mono">
              Navigation
            </div>
            {mainNav.map((item) => {
              const IconComp = item.icon
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={onCloseMobile}
                  className={({ isActive }) =>
                    `flex items-center justify-between px-3 py-2 rounded-xl text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 font-semibold'
                        : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-900'
                    }`
                  }
                >
                  <div className="flex items-center gap-2.5">
                    <IconComp className="w-4 h-4" />
                    <span>{item.label}</span>
                  </div>
                  {item.count !== undefined && (
                    <span className="text-xs px-2 py-0.5 rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 font-mono">
                      {item.count}
                    </span>
                  )}
                </NavLink>
              )
            })}
          </div>

          {/* Categories Navigation */}
          <div className="space-y-1">
            <div className="px-2 pb-1 flex items-center justify-between text-[11px] font-semibold tracking-wider text-zinc-400 uppercase font-mono">
              <span>Categories</span>
              <FolderTree className="w-3.5 h-3.5" />
            </div>
            {CATEGORIES.map((cat) => {
              const count = TOOLS.filter((t) => t.category === cat.id).length
              return (
                <NavLink
                  key={cat.id}
                  to={`/category/${cat.id}`}
                  onClick={onCloseMobile}
                  className={({ isActive }) =>
                    `flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-colors ${
                      isActive
                        ? 'bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-white font-semibold'
                        : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-100/70 dark:hover:bg-zinc-900/60'
                    }`
                  }
                >
                  <div className="flex items-center gap-2.5 truncate">
                    {categoryIcons[cat.id]}
                    <span className="truncate">{cat.name}</span>
                  </div>
                  <span className="text-[11px] text-zinc-400 font-mono">{count}</span>
                </NavLink>
              )
            })}
          </div>

          {/* System & About */}
          <div className="space-y-1">
            <div className="px-2 pb-1 text-[11px] font-semibold tracking-wider text-zinc-400 uppercase font-mono">
              System
            </div>
            {bottomNav.map((item) => {
              const IconComp = item.icon
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={onCloseMobile}
                  className={({ isActive }) =>
                    `flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 font-semibold'
                        : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-900'
                    }`
                  }
                >
                  <IconComp className="w-4 h-4" />
                  <span>{item.label}</span>
                </NavLink>
              )
            })}
          </div>
        </div>

        {/* Footer Info */}
        <div className="p-3.5 border-t border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950/60 text-xs text-zinc-500 flex items-center justify-between">
          <div className="flex items-center gap-1.5 font-mono text-[11px]">
            <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
            <span>100% Client-Side</span>
          </div>
          <a
            href="https://github.com/sakendarali/DevUtilityKit"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1 hover:text-indigo-600 dark:hover:text-indigo-400 font-medium"
          >
            <span>v1.0.0</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </aside>
    </>
  )
}
