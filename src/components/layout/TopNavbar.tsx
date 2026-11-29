import React from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { Search, Sun, Moon, Menu, ShieldCheck } from 'lucide-react'
import { GithubIcon } from '@/components/common/GithubIcon'
import { useTheme } from '@/context/ThemeContext'
import { TOOLS } from '@/data/tools'

interface TopNavbarProps {
  onOpenMobile: () => void
  onOpenSearch: () => void
}

export const TopNavbar: React.FC<TopNavbarProps> = ({ onOpenMobile, onOpenSearch }) => {
  const { theme, toggleTheme } = useTheme()
  const location = useLocation()

  // Find current tool if on tool page
  const currentTool = TOOLS.find((t) => t.path === location.pathname)

  return (
    <header className="sticky top-0 z-30 h-16 border-b border-zinc-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-md px-4 sm:px-6 flex items-center justify-between">
      {/* Left: Mobile menu toggle & Breadcrumbs */}
      <div className="flex items-center gap-3">
        <button
          onClick={onOpenMobile}
          className="lg:hidden p-2 rounded-xl text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-900 focus:outline-none"
          aria-label="Toggle navigation menu"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div className="hidden sm:flex items-center gap-2 text-sm text-zinc-500">
          <NavLink to="/" className="hover:text-zinc-900 dark:hover:text-white transition-colors">
            Home
          </NavLink>
          {currentTool && (
            <>
              <span>/</span>
              <NavLink
                to={`/category/${currentTool.category}`}
                className="hover:text-zinc-900 dark:hover:text-white transition-colors capitalize"
              >
                {currentTool.category}
              </NavLink>
              <span>/</span>
              <span className="font-semibold text-zinc-900 dark:text-white">
                {currentTool.name}
              </span>
            </>
          )}
        </div>
      </div>

      {/* Center: Global Search Bar Trigger */}
      <div className="flex-1 max-w-md mx-3">
        <button
          onClick={onOpenSearch}
          className="w-full flex items-center justify-between px-3.5 py-2 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/70 hover:bg-zinc-100 dark:hover:bg-zinc-850 text-zinc-500 text-xs sm:text-sm transition-all shadow-xs group"
        >
          <div className="flex items-center gap-2">
            <Search className="w-4 h-4 text-zinc-400 group-hover:text-zinc-600 dark:group-hover:text-zinc-300" />
            <span className="truncate">Search 21+ developer tools...</span>
          </div>
          <kbd className="hidden sm:inline-flex items-center gap-0.5 px-2 py-0.5 text-[10px] font-mono text-zinc-500 bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-md shadow-xs">
            Ctrl K
          </kbd>
        </button>
      </div>

      {/* Right: Security pill, Theme Toggle, GitHub */}
      <div className="flex items-center gap-2 sm:gap-3">
        <div className="hidden md:flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>Local & Secure</span>
        </div>

        <button
          onClick={toggleTheme}
          className="p-2 rounded-xl text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors"
          title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} mode`}
          aria-label="Toggle theme"
        >
          {theme === 'dark' ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5 text-indigo-600" />}
        </button>

        <a
          href="https://github.com/sakendarali/DevUtilityKit"
          target="_blank"
          rel="noreferrer"
          className="p-2 rounded-xl text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors"
          title="GitHub Repository"
          aria-label="GitHub Repository"
        >
          <GithubIcon className="w-5 h-5" />
        </a>
      </div>
    </header>
  )
}
