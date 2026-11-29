import React, { createContext, useContext, useEffect, useState, useCallback } from 'react'

interface FavoritesContextType {
  favorites: string[]
  toggleFavorite: (toolId: string) => void
  isFavorite: (toolId: string) => boolean
  clearFavorites: () => void
}

const FavoritesContext = createContext<FavoritesContextType | undefined>(undefined)

export const FavoritesProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('devutilitykit_favorites')
      return saved ? JSON.parse(saved) : ['json-formatter', 'jwt-decoder', 'uuid', 'regex-tester']
    } catch {
      return ['json-formatter', 'jwt-decoder', 'uuid', 'regex-tester']
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem('devutilitykit_favorites', JSON.stringify(favorites))
    } catch (e) {
      console.error('Failed to save favorites to localStorage', e)
    }
  }, [favorites])

  const toggleFavorite = useCallback((toolId: string) => {
    setFavorites((prev) =>
      prev.includes(toolId) ? prev.filter((id) => id !== toolId) : [...prev, toolId]
    )
  }, [])

  const isFavorite = useCallback(
    (toolId: string) => favorites.includes(toolId),
    [favorites]
  )

  const clearFavorites = useCallback(() => {
    setFavorites([])
  }, [])

  return (
    <FavoritesContext.Provider value={{ favorites, toggleFavorite, isFavorite, clearFavorites }}>
      {children}
    </FavoritesContext.Provider>
  )
}

export const useFavorites = () => {
  const context = useContext(FavoritesContext)
  if (!context) {
    throw new Error('useFavorites must be used within a FavoritesProvider')
  }
  return context
}
