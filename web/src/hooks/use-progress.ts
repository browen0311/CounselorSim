'use client'

import { useEffect } from 'react'
import { useProgressStore } from '@/stores/progress-store'

export function useProgress() {
  const init = useProgressStore((s) => s.init)
  const initialized = useProgressStore((s) => s.initialized)
  const scenarios = useProgressStore((s) => s.scenarios)
  const saveResult = useProgressStore((s) => s.saveResult)
  const getProgress = useProgressStore((s) => s.getProgress)
  const isExtendedUnlocked = useProgressStore((s) => s.isExtendedUnlocked)
  const getTotalCompleted = useProgressStore((s) => s.getTotalCompleted)
  const getAverageScores = useProgressStore((s) => s.getAverageScores)

  useEffect(() => {
    if (!initialized) {
      init()
    }
  }, [init, initialized])

  return {
    initialized,
    scenarios,
    saveResult,
    getProgress,
    isExtendedUnlocked,
    getTotalCompleted,
    getAverageScores,
  }
}
