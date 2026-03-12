import type { HiddenValues } from './values'

export type ModuleId = 'A' | 'B' | 'C' | 'D' | 'E' | 'F' | 'G'
export type Difficulty = 'beginner' | 'intermediate' | 'advanced'

export interface Module {
  id: ModuleId
  name: string
  description: string
  icon: string
  color: string
  scenarios: string[] // scenario IDs
}

export interface ResponseRule {
  id: string
  condition: string           // Description of what triggers this rule
  positiveResponse: {
    description: string       // When the user does well
    valueDelta: Partial<Record<keyof HiddenValues, number>>
    exampleResponse: string
  }
  negativeResponse: {
    description: string       // When the user does poorly
    valueDelta: Partial<Record<keyof HiddenValues, number>>
    exampleResponse: string
  }
}

export interface CharacterProfile {
  name: string
  gender: string
  grade: string
  personality: string[]
  currentState: string[]
  defensePatterns: string[]
  deepState: string[]         // Revealed at high trust
}

export interface Scenario {
  id: string                  // e.g., 'A-1', 'A-1b'
  moduleId: ModuleId
  title: string
  subtitle?: string           // Extended scenario subtitle
  difficulty: Difficulty
  isExtended: boolean
  unlockCondition?: string    // e.g., 'A-1 得分 ≥ 70'
  parentScenarioId?: string   // For extended scenarios

  // Briefing
  briefing: {
    client: string            // Individual info
    referralSource: string
    knownInfo: string[]
    location: string
    objective: string
    openingScene: string      // Narrative description when entering
  }

  // Character
  character: CharacterProfile

  // Training focus
  coreChallenges: string[]
  trainingAbilities: string[]

  // Hidden values
  initialValues: HiddenValues

  // Dynamic response rules
  responseRules: ResponseRule[]

  // Deep disclosure trigger
  deepDisclosure?: {
    trustThreshold: number
    opennessThreshold: number
    description: string
    exampleResponse: string
  }

  // Available roles for multi-role switching
  availableRoles?: string[]

  // Safety-specific flags
  requiresMandatoryReporting?: boolean
  safetyTopics?: string[]
}

export interface ScenarioSummary {
  id: string
  moduleId: ModuleId
  title: string
  difficulty: Difficulty
  isExtended: boolean
  parentScenarioId?: string
  briefing?: {
    objective: string
  }
}
