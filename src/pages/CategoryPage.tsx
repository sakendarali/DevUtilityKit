import React from 'react'
import { useParams, Link } from 'react-router-dom'
import { TOOLS } from '@/data/tools'
import { CATEGORIES } from '@/data/categories'
import { ToolCard } from '@/components/dashboard/ToolCard'
import { FolderTree, ArrowLeft } from 'lucide-react'

export const CategoryPage: React.FC = () => {
  const { categoryId } = useParams<{ categoryId: string }>()
  const category = CATEGORIES.find((c) => c.id === categoryId)
  const categoryTools = TOOLS.filter((t) => t.category === categoryId)

  if (!category) {
    return (
      <div className="p-12 text-center">
        <h2 className="text-xl font-bold text-zinc-900 dark:text-white">Category Not Found</h2>
        <Link to="/tools" className="mt-4 inline-flex items-center gap-1 text-sm text-indigo-600 hover:underline">
          <ArrowLeft className="w-4 h-4" /> Back to All Tools
        </Link>
      </div>
    )
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      <div className="flex items-center gap-4">
        <div
          className={`w-12 h-12 rounded-2xl bg-gradient-to-tr ${category.color} flex items-center justify-center text-white shadow-md`}
        >
          <FolderTree className="w-6 h-6" />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-white">
              {category.name}
            </h1>
            <span className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-zinc-200 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300">
              {categoryTools.length} {categoryTools.length === 1 ? 'tool' : 'tools'}
            </span>
          </div>
          <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
            {category.description}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {categoryTools.map((tool) => (
          <ToolCard key={tool.id} tool={tool} />
        ))}
      </div>
    </div>
  )
}
