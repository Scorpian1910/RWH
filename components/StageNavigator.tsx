'use client'

import React from 'react'
import { useStage } from '@/hooks/useStageManager'

export function StageNavigator() {
  const { nextStage, prevStage } = useStage()

  return (
    <>
      {/* Right half: go next */}
      <div
        onClick={nextStage}
        className="absolute top-0 right-0 w-1/2 h-full z-30 cursor-pointer"
      />

      {/* Left half: go previous */}
      <div
        onClick={prevStage}
        className="absolute top-0 left-0 w-1/2 h-full z-30 cursor-pointer"
      />
    </>
  )
}
