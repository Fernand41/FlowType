'use client'

import { createContext, useContext, useState, ReactNode } from 'react'
import { GameStats, initialStats } from './gameEngine'

// ============================================================
// TYPES
// ============================================================
export interface Session {
  rank: string
  wpm: number
  accuracy: number
  time: string
  lang: 'fr' | 'en'
}

export interface GameStore {
  // Player
  pseudo: string
  setPseudo: (v: string) => void

  // Language
  lang: 'fr' | 'en'
  setLang: (v: 'fr' | 'en') => void

  // Stats
  stats: GameStats
  setStats: (v: GameStats) => void
  resetStats: () => void

  // Sessions
  sessions: Session[]
  addSession: (s: Session) => void
}

// ============================================================
// CONTEXT
// ============================================================
const GameContext = createContext<GameStore | null>(null)

// ============================================================
// PROVIDER
// ============================================================
export function GameProvider({ children }: { children: ReactNode }) {
  const [pseudo, setPseudo] = useState('')
  const [lang, setLang] = useState<'fr' | 'en'>('fr')
  const [stats, setStats] = useState<GameStats>(initialStats)
  const [sessions, setSessions] = useState<Session[]>(() => {
    if (typeof window === 'undefined') return []
    try {
      return JSON.parse(localStorage.getItem('ft_sessions') || '[]')
    } catch {
      return []
    }
  })

  function resetStats() {
    setStats(initialStats)
  }

  function addSession(s: Session) {
    setSessions(prev => {
      const updated = [s, ...prev].slice(0, 10)
      localStorage.setItem('ft_sessions', JSON.stringify(updated))
      return updated
    })
  }

  return (
    <GameContext.Provider value={{
      pseudo, setPseudo,
      lang, setLang,
      stats, setStats, resetStats,
      sessions, addSession,
    }}>
      {children}
    </GameContext.Provider>
  )
}

// ============================================================
// HOOK
// ============================================================
export function useGame(): GameStore {
  const ctx = useContext(GameContext)
  if (!ctx) throw new Error('useGame must be used inside GameProvider')
  return ctx
}