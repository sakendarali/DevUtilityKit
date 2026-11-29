export type ToolLevel = 'beginner' | 'intermediate' | 'advanced'

export type ToolCategory =
  | 'formatting'
  | 'encoding'
  | 'generators'
  | 'web-network'
  | 'converters'
  | 'text'
  | 'security'

export interface ToolItem {
  id: string
  name: string
  description: string
  category: ToolCategory
  level: ToolLevel
  path: string
  icon: string
  tags: string[]
  popular?: boolean
  featured?: boolean
}

export interface CategoryItem {
  id: ToolCategory
  name: string
  description: string
  icon: string
  color: string
}
