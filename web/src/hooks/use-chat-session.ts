'use client'

import { useCallback, useRef } from 'react'
import { useSessionStore } from '@/stores/session-store'
import { applyValueDelta } from '@/lib/value-engine'
import type { EvaluationResult } from '@/types/chat'

const NEUTRAL_EVALUATION: EvaluationResult = {
  valueDelta: { trust: 0, openness: 0, emotion: 0, crisis: 0 },
  matchedRule: null,
  reasoning: '',
  triggerEvent: null,
}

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
      abortControllerRef.current = new AbortController()
      const signal = abortControllerRef.current.signal

      // 並行送出 evaluate 與 chat：chat 用「中性 evaluation」做佔位，
      // 評估結果回來後再更新 ValueDashboard，避免使用者等待序列式請求。
      const evalRequest = fetch('/api/evaluate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          scenarioId: currentSession.scenarioId,
          messages: currentSession.messages,
          hiddenValues: currentSession.currentValues,
          coachMode: currentSession.coachMode,
          guidedMode: false,
          approach: currentSession.approach,
        }),
        signal,
      })

      const chatRequest = fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          scenarioId: currentSession.scenarioId,
          messages: currentSession.messages,
          hiddenValues: currentSession.currentValues,
          evaluation: NEUTRAL_EVALUATION,
          coachMode: currentSession.coachMode,
          currentRole: currentSession.currentRole,
          approach: currentSession.approach,
        }),
        signal,
      })

      // evaluate 一回來就更新 dashboard，不等 chat stream
      const evalResultPromise: Promise<EvaluationResult> = (async () => {
        const evalResponse = await evalRequest
        if (!evalResponse.ok) {
          const errorBody = await evalResponse.json().catch(() => null)
          const detail = errorBody?.detail ?? errorBody?.message ?? `HTTP ${evalResponse.status}`
          throw new Error(`Evaluation failed: ${detail}`)
        }
        const evaluation: EvaluationResult = await evalResponse.json()
        addEvaluation(evaluation)
        const newValues = applyValueDelta(
          currentSession.currentValues,
          evaluation.valueDelta
        )
        updateValues(newValues, evaluation.reasoning, evaluation.matchedRule ?? undefined)
        return evaluation
      })()

      // 確保 evaluate 失敗時不會變成未捕捉的 promise rejection
      evalResultPromise.catch(() => {})

      try {
        const chatResponse = await chatRequest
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

        // 等 evaluate 結果（通常 stream 結束時已經完成）。
        // 失敗時降級為中性 evaluation，避免訊息已送出卻丟錯造成 UX 混亂。
        let evaluation: EvaluationResult
        try {
          evaluation = await evalResultPromise
        } catch (evalError) {
          console.error('Evaluation failed (chat already streamed):', evalError)
          evaluation = NEUTRAL_EVALUATION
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
