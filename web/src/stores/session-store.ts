import { create } from 'zustand'
import type { ChatMessage, ChatSession, SessionStatus, EvaluationResult, CounselingApproach } from '@/types/chat'
import type { HiddenValues, ValueSnapshot } from '@/types/values'
import { getMaxTurns } from '@/lib/value-engine'
import type { Difficulty } from '@/types/scenario'

interface SessionState {
  session: ChatSession | null
  isStreaming: boolean

  // Actions
  startSession: (scenarioId: string, initialValues: HiddenValues, difficulty: Difficulty, coachMode: boolean, guidedMode: boolean, approach?: CounselingApproach) => void
  addUserMessage: (content: string) => void
  addAssistantMessage: (content: string, id?: string) => string | undefined
  addSystemMessage: (content: string) => void
  updateAssistantMessage: (id: string, content: string) => void
  addEvaluation: (evaluation: EvaluationResult) => void
  updateValues: (newValues: HiddenValues, reasoning?: string, matchedRule?: string) => void
  setStatus: (status: SessionStatus) => void
  setCoachMode: (enabled: boolean) => void
  setGuidedMode: (enabled: boolean) => void
  setCurrentRole: (role: string) => void
  setStreaming: (streaming: boolean) => void
  endSession: () => void
  resetSession: () => void
}

export const useSessionStore = create<SessionState>((set, get) => ({
  session: null,
  isStreaming: false,

  startSession: (scenarioId, initialValues, difficulty, coachMode, guidedMode, approach = 'integrative') => {
    const session: ChatSession = {
      id: `session-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      scenarioId,
      startedAt: Date.now(),
      messages: [],
      currentValues: { ...initialValues },
      valueHistory: [
        {
          turn: 0,
          values: { ...initialValues },
          reasoning: '初始值',
        },
      ],
      turnCount: 0,
      maxTurns: getMaxTurns(difficulty),
      coachMode,
      guidedMode,
      approach,
      currentRole: 'default',
      status: 'active',
      evaluations: [],
    }
    set({ session })
  },

  addUserMessage: (content) => {
    const { session } = get()
    if (!session) return

    const newTurn = session.turnCount + 1
    const message: ChatMessage = {
      id: `msg-${Date.now()}-user`,
      role: 'user',
      content,
      timestamp: Date.now(),
      turn: newTurn,
    }

    set({
      session: {
        ...session,
        messages: [...session.messages, message],
        turnCount: newTurn,
      },
    })
  },

  addAssistantMessage: (content, id) => {
    const { session } = get()
    if (!session) return undefined

    const messageId = id ?? `msg-${Date.now()}-assistant`

    const message: ChatMessage = {
      id: messageId,
      role: 'assistant',
      content,
      timestamp: Date.now(),
    }

    set({
      session: {
        ...session,
        messages: [...session.messages, message],
      },
    })

    return messageId
  },

  addSystemMessage: (content) => {
    const { session } = get()
    if (!session) return

    const message: ChatMessage = {
      id: `msg-${Date.now()}-system`,
      role: 'system',
      content,
      timestamp: Date.now(),
    }

    set({
      session: {
        ...session,
        messages: [...session.messages, message],
      },
    })
  },

  updateAssistantMessage: (id, content) => {
    const { session } = get()
    if (!session) return

    set({
      session: {
        ...session,
        messages: session.messages.map((m) =>
          m.id === id ? { ...m, content } : m
        ),
      },
    })
  },

  addEvaluation: (evaluation) => {
    const { session } = get()
    if (!session) return

    set({
      session: {
        ...session,
        evaluations: [...session.evaluations, evaluation],
      },
    })
  },

  updateValues: (newValues, reasoning, matchedRule) => {
    const { session } = get()
    if (!session) return

    const snapshot: ValueSnapshot = {
      turn: session.turnCount,
      values: { ...newValues },
      reasoning,
      matchedRule,
    }

    set({
      session: {
        ...session,
        currentValues: { ...newValues },
        valueHistory: [...session.valueHistory, snapshot],
      },
    })
  },

  setStatus: (status) => {
    const { session } = get()
    if (!session) return
    set({ session: { ...session, status } })
  },

  setCoachMode: (enabled) => {
    const { session } = get()
    if (!session) return
    set({ session: { ...session, coachMode: enabled } })
  },

  setGuidedMode: (enabled) => {
    const { session } = get()
    if (!session) return
    set({ session: { ...session, guidedMode: enabled } })
  },

  setCurrentRole: (role) => {
    const { session } = get()
    if (!session) return
    set({ session: { ...session, currentRole: role } })
  },

  setStreaming: (streaming) => {
    set({ isStreaming: streaming })
  },

  endSession: () => {
    const { session } = get()
    if (!session) return
    set({
      session: {
        ...session,
        status: 'ended',
        endedAt: Date.now(),
      },
    })
  },

  resetSession: () => {
    set({ session: null, isStreaming: false })
  },
}))
