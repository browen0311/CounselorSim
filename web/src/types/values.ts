export interface HiddenValues {
  trust: number      // 信任值 0-100
  openness: number   // 開放度 0-100
  emotion: number    // 情緒強度 0-100
  crisis: number     // 危機指數 0-100
}

export interface ValueDelta {
  trust: number
  openness: number
  emotion: number
  crisis: number
}

export interface ValueSnapshot {
  turn: number
  values: HiddenValues
  reasoning?: string
  matchedRule?: string
}

export type ValueKey = keyof HiddenValues

export const VALUE_LABELS: Record<ValueKey, string> = {
  trust: '信任值',
  openness: '開放度',
  emotion: '情緒強度',
  crisis: '危機指數',
}

export const VALUE_COLORS: Record<ValueKey, string> = {
  trust: '#3b82f6',
  openness: '#10b981',
  emotion: '#f59e0b',
  crisis: '#ef4444',
}

// Threshold effects
export interface ThresholdEffect {
  range: [number, number]
  label: string
  description: string
}

export const TRUST_THRESHOLDS: ThresholdEffect[] = [
  { range: [0, 20], label: '極低', description: '個案抗拒、想離開、可能出現攻擊性語言' },
  { range: [21, 40], label: '低', description: '個案保持防衛，回應敷衍' },
  { range: [41, 60], label: '中等', description: '個案開始願意多說一些，敏感話題仍會退縮' },
  { range: [61, 80], label: '高', description: '個案主動分享更多、展現真實情緒' },
  { range: [81, 100], label: '極高', description: '個案充分信任，可討論核心議題' },
]

export const EMOTION_THRESHOLDS: ThresholdEffect[] = [
  { range: [0, 30], label: '平靜', description: '可正常對話' },
  { range: [31, 60], label: '波動', description: '明顯情緒波動，可能突然沉默' },
  { range: [61, 80], label: '激動', description: '可能哭泣、憤怒、或焦慮發作' },
  { range: [81, 100], label: '崩潰', description: '情緒崩潰，需啟動安全機制' },
]

export const CRISIS_THRESHOLDS: ThresholdEffect[] = [
  { range: [0, 30], label: '一般', description: '一般輔導情境' },
  { range: [31, 60], label: '留意', description: '需進一步評估' },
  { range: [61, 80], label: '警戒', description: '需啟動校內通報與安全計畫' },
  { range: [81, 100], label: '危急', description: '需立即通報與危機處理' },
]
