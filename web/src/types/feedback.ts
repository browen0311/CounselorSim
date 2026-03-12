import type { ValueSnapshot } from './values'

export interface DimensionScore {
  id: string
  name: string
  score: number               // 0-100
  comment: string
}

export interface KeyMoment {
  turn: number
  userMessage: string
  analysis: string
  isPositive: boolean
  alternativeResponse?: string  // Suggested alternative (for growth areas)
  valueImpact?: string
}

export interface KnowledgeNugget {
  title: string
  content: string
  icon?: string
  theorySource?: string // 理論來源標籤（Rogers / Carkhuff / Hill / SFBT / CBT）
}

export interface FeedbackReport {
  sessionId: string
  scenarioId: string
  scenarioTitle: string
  difficulty: string
  coachMode: boolean
  approach?: string
  turnCount: number
  date: string

  // Scores
  dimensions: DimensionScore[]
  overallScore: number
  level: FeedbackLevel

  // Highlights
  positiveHighlights: KeyMoment[]
  growthAreas: KeyMoment[]

  // Knowledge
  knowledgeNuggets: KnowledgeNugget[]

  // Value summary
  valueHistory: ValueSnapshot[]
  valueSummary: string

  // Next steps
  nextSteps: string[]
  canUnlockExtended: boolean
  recommendedScenarioId?: string

  // Safety resources (if applicable)
  safetyResources?: string[]
}

export type FeedbackLevel =
  | 'excellent'    // 90+
  | 'good'         // 70-89
  | 'developing'   // 50-69
  | 'needs_work'   // <50

export const FEEDBACK_LEVEL_LABELS: Record<FeedbackLevel, string> = {
  excellent: '表現優秀',
  good: '良好',
  developing: '持續成長中',
  needs_work: '需要加油',
}

export const FEEDBACK_LEVEL_COLORS: Record<FeedbackLevel, string> = {
  excellent: '#10b981',
  good: '#3b82f6',
  developing: '#f59e0b',
  needs_work: '#ef4444',
}

export const DIMENSION_IDS = [
  'rapport',
  'questioning',
  'crisisAssessment',
  'ethics',
  'sessionStructure',
  'systemicCollaboration',
] as const

export type DimensionId = typeof DIMENSION_IDS[number]

export const DIMENSION_LABELS: Record<DimensionId, string> = {
  rapport: '關係建立與同理心',
  questioning: '提問與探索技巧',
  crisisAssessment: '危機評估能力',
  ethics: '專業倫理判斷',
  sessionStructure: '整體晤談架構',
  systemicCollaboration: '多元系統合作',
}
