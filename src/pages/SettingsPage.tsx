import React from 'react'
import { useTheme } from '@/context/ThemeContext'
import { useFavorites } from '@/context/FavoritesContext'
import { useHistory } from '@/context/HistoryContext'
import { useToast } from '@/context/ToastContext'
import { Sun, Moon, Trash2, Shield, Keyboard, Database } from 'lucide-react'

export const SettingsPage: React.FC = () => {
  const { theme, setTheme } = useTheme()
  const { favorites, clearFavorites } = useFavorites()
  const { recentTools, clearRecent } = useHistory()
  const { showToast } = useToast()

  const handleClearAll = () => {
    if (window.confirm('Are you sure you want to reset all preferences, favorites, and history?')) {
      clearFavorites()
      clearRecent()
      localStorage.removeItem('devutilitykit_theme')
      showToast('All local storage data cleared', 'info')
    }
  }

  return (
    <div className="max-w-4xl space-y-8 animate-in fade-in duration-200">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-white">
          Platform Settings
        </h1>
        <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
          Configure appearance, manage local state, and inspect client security policies.
        </p>
      </div>

      {/* Theme Settings */}
      <div className="p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-xs space-y-4">
        <h2 className="text-base font-bold text-zinc-900 dark:text-white flex items-center gap-2">
          <span>Appearance & Theme</span>
        </h2>
        <p className="text-xs text-zinc-500">
          DevUtilityKit defaults to dark mode for optimal developer ergonomics.
        </p>
        <div className="grid grid-cols-2 gap-4 max-w-sm">
          <button
            onClick={() => setTheme('dark')}
            className={`flex items-center gap-2.5 p-3.5 rounded-xl border text-sm font-semibold transition-all ${
              theme === 'dark'
                ? 'border-indigo-600 bg-indigo-500/10 text-indigo-400'
                : 'border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400'
            }`}
          >
            <Moon className="w-4 h-4 text-indigo-500" />
            <span>Dark Theme</span>
          </button>
          <button
            onClick={() => setTheme('light')}
            className={`flex items-center gap-2.5 p-3.5 rounded-xl border text-sm font-semibold transition-all ${
              theme === 'light'
                ? 'border-indigo-600 bg-indigo-500/10 text-indigo-600'
                : 'border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400'
            }`}
          >
            <Sun className="w-4 h-4 text-amber-500" />
            <span>Light Theme</span>
          </button>
        </div>
      </div>

      {/* Local Data Management */}
      <div className="p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Database className="w-5 h-5 text-indigo-500" />
            <h2 className="text-base font-bold text-zinc-900 dark:text-white">Local Data & Storage</h2>
          </div>
          <button
            onClick={handleClearAll}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-xl text-rose-600 dark:text-rose-400 border border-rose-200 dark:border-rose-900/50 hover:bg-rose-50 dark:hover:bg-rose-950/30 transition-colors"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Reset All Local Storage</span>
          </button>
        </div>
        <p className="text-xs text-zinc-500 leading-relaxed">
          All settings, favorites, and interaction history are stored exclusively in your browser's
          `localStorage`. No database, no user profile, and no cloud sync exist.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
          <div className="p-4 rounded-xl border border-zinc-100 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950/50 flex items-center justify-between">
            <div>
              <p className="text-xs text-zinc-500">Saved Favorites</p>
              <p className="text-lg font-bold text-zinc-900 dark:text-white">{favorites.length} tools</p>
            </div>
            <button
              onClick={clearFavorites}
              className="text-xs text-rose-600 hover:underline"
            >
              Clear
            </button>
          </div>
          <div className="p-4 rounded-xl border border-zinc-100 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950/50 flex items-center justify-between">
            <div>
              <p className="text-xs text-zinc-500">Recent Tool History</p>
              <p className="text-lg font-bold text-zinc-900 dark:text-white">{recentTools.length} entries</p>
            </div>
            <button
              onClick={clearRecent}
              className="text-xs text-rose-600 hover:underline"
            >
              Clear
            </button>
          </div>
        </div>
      </div>

      {/* Keyboard Shortcuts */}
      <div className="p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-xs space-y-4">
        <div className="flex items-center gap-2">
          <Keyboard className="w-5 h-5 text-indigo-500" />
          <h2 className="text-base font-bold text-zinc-900 dark:text-white">Keyboard Shortcuts</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div className="flex items-center justify-between p-3 rounded-xl bg-zinc-50 dark:bg-zinc-850">
            <span className="text-zinc-600 dark:text-zinc-300">Open Global Tool Search</span>
            <kbd className="px-2 py-1 bg-white dark:bg-zinc-700 border border-zinc-200 dark:border-zinc-600 rounded font-mono shadow-xs">
              Ctrl + K / ⌘ + K
            </kbd>
          </div>
          <div className="flex items-center justify-between p-3 rounded-xl bg-zinc-50 dark:bg-zinc-850">
            <span className="text-zinc-600 dark:text-zinc-300">Close Search Modal</span>
            <kbd className="px-2 py-1 bg-white dark:bg-zinc-700 border border-zinc-200 dark:border-zinc-600 rounded font-mono shadow-xs">
              Esc
            </kbd>
          </div>
          <div className="flex items-center justify-between p-3 rounded-xl bg-zinc-50 dark:bg-zinc-850">
            <span className="text-zinc-600 dark:text-zinc-300">Navigate Results</span>
            <kbd className="px-2 py-1 bg-white dark:bg-zinc-700 border border-zinc-200 dark:border-zinc-600 rounded font-mono shadow-xs">
              ↑ / ↓
            </kbd>
          </div>
          <div className="flex items-center justify-between p-3 rounded-xl bg-zinc-50 dark:bg-zinc-850">
            <span className="text-zinc-600 dark:text-zinc-300">Select Tool</span>
            <kbd className="px-2 py-1 bg-white dark:bg-zinc-700 border border-zinc-200 dark:border-zinc-600 rounded font-mono shadow-xs">
              Enter
            </kbd>
          </div>
        </div>
      </div>

      {/* Security Statement */}
      <div className="p-6 rounded-2xl border border-emerald-500/20 bg-emerald-500/5 dark:bg-emerald-950/20 space-y-3">
        <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-bold text-sm">
          <Shield className="w-4 h-4" />
          <span>Security & Local Execution Guarantee</span>
        </div>
        <p className="text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed">
          DevUtilityKit runs entirely within your browser sandboxed JavaScript runtime. No code,
          JSON, private tokens, passwords, or hashes are ever transmitted to any third-party server
          or telemetry service.
        </p>
      </div>
    </div>
  )
}
