import React from 'react'
import { ShieldCheck, Heart, Lock, Cpu, Sparkles, Terminal } from 'lucide-react'
import { GithubIcon } from '@/components/common/GithubIcon'

export const AboutPage: React.FC = () => {
  return (
    <div className="max-w-4xl space-y-8 animate-in fade-in duration-200">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-white">
          About DevUtilityKit
        </h1>
        <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
          An open-source, privacy-first developer workspace designed to streamline daily workflows.
        </p>
      </div>

      {/* Mission Banner */}
      <div className="p-6 sm:p-8 rounded-3xl border border-indigo-500/20 bg-gradient-to-br from-indigo-500/10 via-purple-500/5 to-transparent space-y-4">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-500/20 text-indigo-400 border border-indigo-500/30">
          <Terminal className="w-3.5 h-3.5" />
          <span>The Philosophy</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 dark:text-white">
          Developer Utilities Should Be Fast, Clean, and Truly Private.
        </h2>
        <p className="text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
          Too many online developer utilities require sign-ups, bombard users with intrusive ads,
          or quietly upload sensitive payloads, API tokens, and confidential corporate data to backend
          logs. DevUtilityKit was built to be different: open-source, beautifully crafted, and engineered
          to execute strictly inside your local browser.
        </p>
      </div>

      {/* Security Commitments Grid */}
      <div className="space-y-4">
        <h3 className="text-lg font-bold text-zinc-900 dark:text-white flex items-center gap-2">
          <Lock className="w-5 h-5 text-emerald-500" />
          <span>Security & Privacy Architecture</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 space-y-2">
            <div className="w-8 h-8 rounded-xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <h4 className="text-sm font-bold text-zinc-900 dark:text-white">Zero Cloud Telemetry</h4>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
              We do not track your input data, query parameters, passwords, or JSON payloads. No
              Google Analytics, Mixpanel, or third-party behavioral scrapers exist in this application.
            </p>
          </div>

          <div className="p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 space-y-2">
            <div className="w-8 h-8 rounded-xl bg-indigo-500/10 text-indigo-500 flex items-center justify-center">
              <Cpu className="w-4 h-4" />
            </div>
            <h4 className="text-sm font-bold text-zinc-900 dark:text-white">Hardware Web Crypto API</h4>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
              Hashing, UUID generation, and cryptographic calculations rely directly on modern W3C
              Standard Web Crypto APIs (`window.crypto.subtle`), ensuring speed and security.
            </p>
          </div>

          <div className="p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 space-y-2">
            <div className="w-8 h-8 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center">
              <Lock className="w-4 h-4" />
            </div>
            <h4 className="text-sm font-bold text-zinc-900 dark:text-white">No Stored Secrets</h4>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
              API keys and JWT authentication tokens used in the REST API tester or JWT decoder are
              never saved to localStorage. They live strictly in volatile memory for the active session.
            </p>
          </div>

          <div className="p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 space-y-2">
            <div className="w-8 h-8 rounded-xl bg-purple-500/10 text-purple-500 flex items-center justify-center">
              <Sparkles className="w-4 h-4" />
            </div>
            <h4 className="text-sm font-bold text-zinc-900 dark:text-white">XSS & Sanitized Rendering</h4>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
              All HTML entities, Markdown previews, and user inputs are strictly escaped and sanitized
              to protect your browser from reflected and DOM-based Cross-Site Scripting.
            </p>
          </div>
        </div>
      </div>

      {/* Tech Stack */}
      <div className="p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 space-y-4">
        <h3 className="text-base font-bold text-zinc-900 dark:text-white">Technology Stack</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
          <div className="p-3 rounded-xl bg-zinc-50 dark:bg-zinc-800 text-center font-mono">
            React 19 & Vite 8
          </div>
          <div className="p-3 rounded-xl bg-zinc-50 dark:bg-zinc-800 text-center font-mono">
            TypeScript 7
          </div>
          <div className="p-3 rounded-xl bg-zinc-50 dark:bg-zinc-800 text-center font-mono">
            Tailwind CSS 4
          </div>
          <div className="p-3 rounded-xl bg-zinc-50 dark:bg-zinc-800 text-center font-mono">
            Vitest & RTL
          </div>
        </div>
      </div>

      {/* Open Source Banner */}
      <div className="p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-100/50 dark:bg-zinc-900/50 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 flex items-center justify-center">
            <GithubIcon className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-zinc-900 dark:text-white">Free & Open Source under MIT</h4>
            <p className="text-xs text-zinc-500">Contributions and feature requests are welcome!</p>
          </div>
        </div>
        <a
          href="https://github.com/sakendarali/DevUtilityKit"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-white dark:bg-white dark:hover:bg-zinc-100 dark:text-zinc-900 text-xs font-bold transition-all"
        >
          <GithubIcon className="w-4 h-4" />
          <span>Star on GitHub</span>
        </a>
      </div>
    </div>
  )
}
