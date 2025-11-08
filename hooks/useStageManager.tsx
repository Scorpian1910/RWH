'use client'

import React, { createContext, useContext, useMemo, useState, useEffect, type ReactNode } from 'react'
import { STAGES, type Stage } from '@/lib/stageConfig'

type StageState = {
  current: Stage
  nextStage: () => void
  prevStage: () => void
}

const DEFAULT_STAGE = STAGES[0]
const StageContext = createContext<StageState | null>(null)

export function StageProvider({ children }: { children: ReactNode }) {
  const [current, setCurrent] = useState<Stage>(DEFAULT_STAGE)

  const nextStage = () => {
    const nextIndex = Math.min(current.id + 1, STAGES.length - 1)
    const next = STAGES[nextIndex]
    setCurrent(next)
    console.log(`[StageManager] ➡ Next Stage: ${next.title}`)
  }

  const prevStage = () => {
    const prevIndex = Math.max(current.id - 1, 0)
    const prev = STAGES[prevIndex]
    setCurrent(prev)
    console.log(`[StageManager] ⬅ Prev Stage: ${prev.title}`)
  }

  // Keyboard shortcuts
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') nextStage()
      if (e.key === 'ArrowLeft') prevStage()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [current])

  const value = useMemo(() => ({ current, nextStage, prevStage }), [current])
  return <StageContext.Provider value={value}>{children}</StageContext.Provider>
}

export function useStage() {
  const ctx = useContext(StageContext)
  if (!ctx) throw new Error('useStage must be used inside StageProvider')
  return ctx
}
