import React, { createContext, useContext, useEffect, useState, useCallback } from 'react'

export interface RecentItem {
  toolId: string
  timestamp: number
}

interface HistoryContextType {
  recentTools: RecentItem[]
  addRecent: (toolId: string) => void
  clearRecent: () => void
}

const HistoryContext = createContext<HistoryContextType | undefined>(undefined)

export const HistoryProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [recentTools, setRecentTools] = useState<RecentItem[]>(() => {
    try {
      const saved = localStorage.getItem('devutilitykit_recent_tools')
      return saved ? JSON.parse(saved) : []
    } catch {
      return []
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem('devutilitykit_recent_tools', JSON.stringify(recentTools))
    } catch (e) {
      console.error('Failed to save recent tools to localStorage', e)
    }
  }, [recentTools])

  const addRecent = useCallback((toolId: string) => {
    setRecentTools((prev) => {
      // Don't re-trigger state update if already the top recent item
      if (prev.length > 0 && prev[0].toolId === toolId) return prev
      const filtered = prev.filter((item) => item.toolId !== toolId)
      return [{ toolId, timestamp: Date.now() }, ...filtered].slice(0, 15)
    })
  }, [])

  const clearRecent = useCallback(() => {
    setRecentTools([])
  }, [])

  return (
    <HistoryContext.Provider value={{ recentTools, addRecent, clearRecent }}>
      {children}
    </HistoryContext.Provider>
  )
}

export const useHistory = () => {
  const context = useContext(HistoryContext)
  if (!context) {
    throw new Error('useHistory must be used within a HistoryProvider')
  }
  return context
}
