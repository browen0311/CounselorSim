'use client'

import { useCallback, useRef } from 'react'
import { useSessionStore } from '@/stores/session-store'
import { applyValueDelta } from '@/lib/value-engine'
import type { EvaluationResult } from '@/types/chat'

export function useChatSession() {
  const session = useSessionStore((s) => s.session)
  const isStreaming = useSessionStore((s) => s.isStreaming)
  const addUserMessage = useSessionStore((s) => s.addUserMessage)
  const addAssistantMessage = useSessionStore((s) => s.addAssistantMessage)
  const updateAssistantMessage = useSessionStore((s) => s.updateAssistantMessage)
  const addEvaluation = useSessionStore((s) => s.addEvaluation)
  const updateValues = useSessionStore((s) => s.updateValues)
  const setStreaming = useSessionStore((s) => s.setStreaming)

  const abortControllerRef = useRef<AbortController | null>(null)

  const sendMessage = useCallback(
    async (content: string) => {
      if (!session || isStreaming) return

      // Add user message
      addUserMessage(content)

      // Get updated session state
      const currentSession = useSessionStore.getState().session
      if (!currentSession) return

      setStreaming(true)

      try {
        // Step 1: Evaluate the user's message
        const evalResponse = await fetch('/api/evaluate', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            scenarioId: currentSession.scenarioId,
            messages: currentSession.messages,
            hiddenValues: currentSession.currentValues,
            coachMode: currentSession.coachMode,
            guidedMode: currentSession.guidedMode,
            approach: currentSession.approach,
          }),
        })

        if (!evalResponse.ok) {
          const errorBody = await evalResponse.json().catch(() => null)
          const detail = errorBody?.detail ?? errorBody?.message ?? `HTTP ${evalResponse.status}`
          throw new Error(`Evaluation failed: ${detail}`)
        }

        const evaluation: EvaluationResult = await evalResponse.json()
        addEvaluation(evaluation)

        // Apply value changes
        const newValues = applyValueDelta(
          currentSession.currentValues,
          evaluation.valueDelta
        )
        updateValues(newValues, evaluation.reasoning, evaluation.matchedRule ?? undefined)

        // Step 2: Get character response (streaming)
        abortControllerRef.current = new AbortController()

        const chatResponse = await fetch('/api/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            scenarioId: currentSession.scenarioId,
            messages: currentSession.messages,
            hiddenValues: newValues,
            evaluation,
            coachMode: currentSession.coachMode,
            currentRole: currentSession.currentRole,
            approach: currentSession.approach,
          }),
          signal: abortControllerRef.current.signal,
        })

        if (!chatResponse.ok) {
          const errorBody = await chatResponse.json().catch(() => null)
          const detail = errorBody?.detail ?? errorBody?.message ?? `HTTP ${chatResponse.status}`
          throw new Error(`Chat failed: ${detail}`)
        }

        // Create placeholder message for streaming
        const assistantMsgId = `msg-${Date.now()}-assistant`
        addAssistantMessage('', assistantMsgId)

        // Read the stream
        const reader = chatResponse.body?.getReader()
        const decoder = new TextDecoder()
        let fullText = ''

        if (reader) {
          while (true) {
            const { done, value } = await reader.read()
            if (done) break

            const chunk = decoder.decode(value, { stream: true })
            // toTextStreamResponse() returns plain text chunks (no prefix)
            fullText += chunk
            updateAssistantMessage(assistantMsgId, fullText)
          }
        }

        // Ensure final message is set
        if (fullText) {
          updateAssistantMessage(assistantMsgId, fullText)
        }

        // Check if session should end (after assistant responds)
        const updatedSession = useSessionStore.getState().session
        if (updatedSession && updatedSession.turnCount >= updatedSession.maxTurns) {
          return { evaluation, ended: true }
        }

        return { evaluation, ended: false }
      } catch (error) {
        if ((error as Error).name === 'AbortError') {
          // User cancelled
          return
        }
        console.error('Chat session error:', error)
        throw error
      } finally {
        setStreaming(false)
        abortControllerRef.current = null
      }
    },
    [
      session,
      isStreaming,
      addUserMessage,
      addAssistantMessage,
      updateAssistantMessage,
      addEvaluation,
      updateValues,
      setStreaming,
    ]
  )

  const stopStreaming = useCallback(() => {
    abortControllerRef.current?.abort()
    setStreaming(false)
  }, [setStreaming])

  return {
    session,
    isStreaming,
    sendMessage,
    stopStreaming,
  }
}
