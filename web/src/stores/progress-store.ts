import { create } from 'zustand'
import type { FeedbackReport } from '@/types/feedback'

interface ScenarioProgress {
  scenarioId: string
  bestScore: number
  attempts: number
  lastAttemptDate: string
  unlockedExtended: boolean
  feedbackReports: FeedbackReport[]
}

interface ProgressState {
  scenarios: Record<string, ScenarioProgress>
  initialized: boolean

  // Actions
  init: () => void
  saveResult: (scenarioId: string, report: FeedbackReport) => void
  getProgress: (scenarioId: string) => ScenarioProgress | undefined
  isExtendedUnlocked: (parentScenarioId: string) => boolean
  getTotalCompleted: () => number
  getAverageScores: () => Record<string, number>
  getGlobalStats: () => {
    completedCount: number
    totalAttempts: number
    averageScore: number
  }
  clearProgress: () => void
}

const STORAGE_KEY = 'counselorsim-progress'

export const useProgressStore = create<ProgressState>((set, get) => ({
  scenarios: {},
  initialized: false,

  init: () => {
    if (typeof window === 'undefined') return
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored) {
        const parsed = JSON.parse(stored)
        set({ scenarios: parsed, initialized: true })
      } else {
        set({ initialized: true })
      }
    } catch {
      set({ initialized: true })
    }
  },

  saveResult: (scenarioId, report) => {
    const { scenarios } = get()
    const existing = scenarios[scenarioId]

    const updated: ScenarioProgress = {
      scenarioId,
      bestScore: Math.max(existing?.bestScore ?? 0, report.overallScore),
      attempts: (existing?.attempts ?? 0) + 1,
      lastAttemptDate: report.date,
      unlockedExtended: report.canUnlockExtended || (existing?.unlockedExtended ?? false),
      feedbackReports: [
        ...(existing?.feedbackReports ?? []).slice(-4), // Keep last 5
        report,
      ],
    }

    const newScenarios = { ...scenarios, [scenarioId]: updated }
    set({ scenarios: newScenarios, initialized: true })

    // Persist to localStorage
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(newScenarios))
      } catch {
        // localStorage full, ignore
      }
    }
  },

  getProgress: (scenarioId) => {
    return get().scenarios[scenarioId]
  },

  isExtendedUnlocked: (parentScenarioId) => {
    const progress = get().scenarios[parentScenarioId]
    return progress?.unlockedExtended ?? false
  },

  getTotalCompleted: () => {
    return Object.values(get().scenarios).filter((s) => s.attempts > 0).length
  },

  getAverageScores: () => {
    const { scenarios } = get()
    const allReports = Object.values(scenarios).flatMap(
      (s) => s.feedbackReports
    )

    if (allReports.length === 0) return {}

    const dimensionScores: Record<string, number[]> = {}
    for (const report of allReports) {
      if (!report.dimensions) continue
      for (const dim of report.dimensions) {
        if (!dimensionScores[dim.id]) {
          dimensionScores[dim.id] = []
        }
        dimensionScores[dim.id].push(dim.score)
      }
    }

    const averages: Record<string, number> = {}
    for (const [id, scores] of Object.entries(dimensionScores)) {
      averages[id] = Math.round(
        scores.reduce((a, b) => a + b, 0) / scores.length
      )
    }

    return averages
  },

  getGlobalStats: () => {
    const { scenarios } = get()
    const scenarioList = Object.values(scenarios)
    const completedCount = scenarioList.filter((s) => s.attempts > 0).length
    const totalAttempts = scenarioList.reduce((sum, s) => sum + s.attempts, 0)
    
    const allReports = scenarioList.flatMap((s) => s.feedbackReports)
    const averageScore = allReports.length > 0
      ? Math.round(allReports.reduce((sum, r) => sum + r.overallScore, 0) / allReports.length)
      : 0

    return { completedCount, totalAttempts, averageScore }
  },

  clearProgress: () => {
    set({ scenarios: {} })
    if (typeof window !== 'undefined') {
      localStorage.removeItem(STORAGE_KEY)
    }
  },
}))
