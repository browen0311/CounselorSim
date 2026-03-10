import type { HiddenValues, ValueDelta, ValueSnapshot } from './values'

export type MessageRole = 'user' | 'assistant' | 'system'

export interface ChatMessage {
  id: string
  role: MessageRole
  content: string
  timestamp: number
  turn?: number               // Conversation turn number (user turns only)
}

/** 輔導行為分類標籤 */
export type ActionTag =
  | 'empathy'                 // 同理反映
  | 'open_question'           // 開放式提問
  | 'closed_question'         // 封閉式提問
  | 'reflection'              // 摘要反映
  | 'normalization'           // 正常化
  | 'silence_respect'         // 尊重沉默
  | 'encouragement'           // 鼓勵賦能
  | 'psychoeducation'         // 心理教育
  | 'lecturing'               // 說教
  | 'labeling'                // 貼標籤
  | 'premature_advice'        // 過早建議
  | 'topic_shift'             // 轉移話題
  | 'self_disclosure'         // 自我揭露
  | 'boundary_setting'        // 界線設定
  | 'other'                   // 其他

export interface EvaluationResult {
  valueDelta: ValueDelta
  matchedRule: string | null
  reasoning: string
  triggerEvent: TriggerEvent | null
  coachHint?: string          // Only when coach mode is on
  actionTag?: ActionTag
  actionTagLabel?: string
}

export type TriggerEvent =
  | 'deep_disclosure'         // Trust/openness reached threshold
  | 'safety_alert'            // Emotion/crisis too high
  | 'ethics_warning'          // Mandatory reporting issue
  | 'session_end'             // Natural end of session
  | 'random_event'            // Random interruption event

export interface ChatSession {
  id: string
  scenarioId: string
  startedAt: number
  endedAt?: number
  messages: ChatMessage[]
  currentValues: HiddenValues
  valueHistory: ValueSnapshot[]
  turnCount: number
  maxTurns: number            // 12/16/20 based on difficulty
  coachMode: boolean
  currentRole: string         // Current character role
  status: SessionStatus
  evaluations: EvaluationResult[]
}

export type SessionStatus =
  | 'briefing'
  | 'active'
  | 'paused'
  | 'ended'
  | 'generating_feedback'

export interface StreamChunk {
  type: 'text' | 'coach_hint' | 'safety_alert' | 'ethics_warning' | 'done'
  content: string
}
