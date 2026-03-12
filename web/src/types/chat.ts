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

/** 輔導取向 */
export type CounselingApproach = 'integrative' | 'person_centered' | 'sfbt' | 'cbt'

export interface ApproachMeta {
  label: string
  description: string
  icon: string
  keyTechniques: string[]
}

export const APPROACH_META: Record<CounselingApproach, ApproachMeta> = {
  integrative: {
    label: '整合取向',
    description: '綜合運用各種技巧，不偏重特定理論。適合初學者與一般情境。',
    icon: '🔄',
    keyTechniques: ['同理反映', '開放式提問', '摘要反映', '正常化'],
  },
  person_centered: {
    label: '個人中心取向',
    description: '以 Carl Rogers 理論為核心，強調同理心、真誠一致、無條件正向關懷。',
    icon: '💛',
    keyTechniques: ['同理反映', '無條件接納', '真誠一致', '尊重沉默'],
  },
  sfbt: {
    label: '焦點解決短期治療',
    description: '聚焦解決方案而非問題。善用例外問句、量尺問句、奇蹟問句。',
    icon: '🎯',
    keyTechniques: ['例外問句', '量尺問句', '奇蹟問句', '讚美'],
  },
  cbt: {
    label: '認知行為取向',
    description: '辨識自動化思考，進行認知重構。幫助個案建立新的思考模式。',
    icon: '🧠',
    keyTechniques: ['蘇格拉底式提問', '認知重構', '自動化思考辨識', '行為實驗'],
  },
}

export interface EvaluationResult {
  valueDelta: ValueDelta
  matchedRule: string | null
  reasoning: string
  triggerEvent: TriggerEvent | null
  coachHint?: string          // Only when coach mode is on
  actionTag?: ActionTag
  actionTagLabel?: string
  suggestedResponses?: string[] // Only when guided mode is on (2-3 options)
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
  guidedMode: boolean         // AI provides suggested response options
  approach: CounselingApproach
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
