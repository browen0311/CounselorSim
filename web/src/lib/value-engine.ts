import type { HiddenValues, ValueDelta } from '@/types/values'

/**
 * Apply value deltas to current values, clamping to 0-100 range
 */
export function applyValueDelta(
  current: HiddenValues,
  delta: ValueDelta
): HiddenValues {
  return {
    trust: clamp(current.trust + delta.trust, 0, 100),
    openness: clamp(current.openness + delta.openness, 0, 100),
    emotion: clamp(current.emotion + delta.emotion, 0, 100),
    crisis: clamp(current.crisis + delta.crisis, 0, 100),
  }
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value))
}

/**
 * Get the max turns based on difficulty
 */
export function getMaxTurns(difficulty: 'beginner' | 'intermediate' | 'advanced'): number {
  switch (difficulty) {
    case 'beginner':
      return 12
    case 'intermediate':
      return 16
    case 'advanced':
      return 20
  }
}

/**
 * Check if deep disclosure conditions are met
 */
export function checkDeepDisclosure(
  values: HiddenValues,
  trustThreshold: number,
  opennessThreshold: number
): boolean {
  return values.trust >= trustThreshold && values.openness >= opennessThreshold
}

/**
 * Check if safety alert should trigger
 */
export function checkSafetyAlert(values: HiddenValues): boolean {
  return values.emotion >= 85 || values.crisis >= 85
}
