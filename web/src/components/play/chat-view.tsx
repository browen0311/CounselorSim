'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import {
  AlertCircle,
  Flag,
  HandHelping,
  ImageIcon,
  Loader2,
  OctagonAlert,
  ShieldAlert,
  Square,
  Sparkles,
} from 'lucide-react'
import { getModule } from '@/data/modules'
import { useChatSession } from '@/hooks/use-chat-session'
import { ETHICS_WARNING_MESSAGE, SAFETY_ALERT_MESSAGE } from '@/lib/gemini/prompts'
import { cn } from '@/lib/utils'
import { useProgressStore } from '@/stores/progress-store'
import { useSessionStore } from '@/stores/session-store'
import type { EvaluationResult } from '@/types/chat'
import type { FeedbackReport } from '@/types/feedback'
import type { Scenario } from '@/types/scenario'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { ChatBubble } from '@/components/play/chat-bubble'
import { ChatInput } from '@/components/play/chat-input'
import { CoachHint } from '@/components/play/coach-hint'
import { ValueDashboard } from '@/components/play/value-dashboard'

const CHAT_BACKGROUNDS = [
  { id: 'none', label: '無', src: '' },
  { id: 'counseling-room', label: '輔導室', src: '/images/scenes/counseling-room.jpg' },
  { id: 'counseling-room-kids', label: '兒童輔導室', src: '/images/scenes/counseling-room-kids.jpg' },
  { id: 'classroom', label: '教室', src: '/images/scenes/classroom.jpg' },
  { id: 'meeting-room', label: '會議室', src: '/images/scenes/meeting-room.jpg' },
] as const

interface ChatViewProps {
  scenario: Scenario
  onFeedbackReady: (report: FeedbackReport) => void
}

export function ChatView({ scenario, onFeedbackReady }: ChatViewProps) {
  const module = getModule(scenario.moduleId)

  const { session, isStreaming, sendMessage, stopStreaming } = useChatSession()
  const endSession = useSessionStore((state) => state.endSession)
  const setStatus = useSessionStore((state) => state.setStatus)
  const addSystemMessage = useSessionStore((state) => state.addSystemMessage)
  const saveResult = useProgressStore((state) => state.saveResult)

  const [latestHint, setLatestHint] = useState<string | null>(null)
  const [suggestedResponses, setSuggestedResponses] = useState<string[]>([])
  const [helpCardCount, setHelpCardCount] = useState(100)
  const [isRequestingHelp, setIsRequestingHelp] = useState(false)
  const [chatBgId, setChatBgId] = useState<string>('none')
  const [showBgPicker, setShowBgPicker] = useState(false)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const [isGeneratingFeedback, setIsGeneratingFeedback] = useState(false)
  const [showEndConfirm, setShowEndConfirm] = useState(false)
  const [showRetryFeedback, setShowRetryFeedback] = useState(false)

  const messageViewportRef = useRef<HTMLDivElement | null>(null)
  const shouldAutoScrollRef = useRef(true)

  const currentSession = session?.scenarioId === scenario.id ? session : null
  const remainingTurns = currentSession
    ? Math.max(0, currentSession.maxTurns - currentSession.turnCount)
    : 0
  const shouldShowTurnWarning =
    !!currentSession &&
    currentSession.status === 'active' &&
    !isGeneratingFeedback &&
    currentSession.turnCount >= currentSession.maxTurns - 2
  const currentTurn = currentSession?.turnCount ?? 0
  const maxTurns = currentSession?.maxTurns ?? 1
  const isNearTurnLimit = remainingTurns <= 3
  const progressPercent = Math.min(100, Math.max(0, (currentTurn / maxTurns) * 100))

  const messages = useMemo(() => {
    if (!currentSession) return []
    return currentSession.messages.filter((message) => {
      if (message.role !== 'assistant') return true
      return message.content.trim().length > 0
    })
  }, [currentSession])

  const previousValues = useMemo(() => {
    if (!currentSession || currentSession.valueHistory.length < 2) return undefined
    return currentSession.valueHistory[currentSession.valueHistory.length - 2]?.values
  }, [currentSession])

  const getTurnEvaluation = useCallback(
    (turn?: number): EvaluationResult | undefined => {
      if (!currentSession || typeof turn !== 'number' || turn <= 0) return undefined
      return currentSession.evaluations[turn - 1]
    },
    [currentSession]
  )

  const scrollToBottom = useCallback((behavior: ScrollBehavior) => {
    const viewport = messageViewportRef.current
    if (!viewport) return
    viewport.scrollTo({ top: viewport.scrollHeight, behavior })
  }, [])

  const handleScroll = useCallback(() => {
    const viewport = messageViewportRef.current
    if (!viewport) return

    const distanceToBottom =
      viewport.scrollHeight - viewport.scrollTop - viewport.clientHeight
    shouldAutoScrollRef.current = distanceToBottom < 72
  }, [])

  // Load help card count from localStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem('helpCardCount')
      if (stored !== null) {
        setHelpCardCount(Math.max(0, parseInt(stored, 10) || 0))
      }
    } catch {
      // localStorage not available
    }
  }, [])

  useEffect(() => {
    if (!currentSession?.coachMode) {
      setLatestHint(null)
    }
  }, [currentSession?.coachMode])

  useEffect(() => {
    if (!shouldAutoScrollRef.current) return
    scrollToBottom('smooth')
  }, [messages, isStreaming, latestHint, suggestedResponses, scrollToBottom])

  useEffect(() => {
    if (!isStreaming) return

    let frameId = 0
    const keepFollowing = () => {
      if (shouldAutoScrollRef.current) {
        scrollToBottom('auto')
      }
      frameId = requestAnimationFrame(keepFollowing)
    }

    frameId = requestAnimationFrame(keepFollowing)
    return () => cancelAnimationFrame(frameId)
  }, [isStreaming, scrollToBottom])

  const handleHelpCard = useCallback(async () => {
    const current = useSessionStore.getState().session
    if (!current || current.scenarioId !== scenario.id || isStreaming || isRequestingHelp || helpCardCount <= 0) return

    setIsRequestingHelp(true)
    try {
      const response = await fetch('/api/evaluate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          scenarioId: current.scenarioId,
          messages: current.messages,
          hiddenValues: current.currentValues,
          coachMode: false,
          guidedMode: true,
          approach: current.approach,
        }),
      })

      if (!response.ok) throw new Error('Help card request failed')

      const result = await response.json()
      if (result.suggestedResponses && result.suggestedResponses.length > 0) {
        setSuggestedResponses(result.suggestedResponses)
        const newCount = helpCardCount - 1
        setHelpCardCount(newCount)
        try {
          localStorage.setItem('helpCardCount', String(newCount))
        } catch {
          // localStorage not available
        }
      }
    } catch (error) {
      console.error('Help card failed:', error)
      setErrorMessage('求助卡使用失敗，請稍後再試。')
    } finally {
      setIsRequestingHelp(false)
    }
  }, [scenario.id, isStreaming, isRequestingHelp, helpCardCount])

  const handleEndSession = useCallback(async () => {
    const current = useSessionStore.getState().session
    if (!current || current.scenarioId !== scenario.id || isGeneratingFeedback) return

    setErrorMessage(null)
    setShowEndConfirm(false)
    setShowRetryFeedback(false)
    setIsGeneratingFeedback(true)
    endSession()
    setStatus('generating_feedback')

    try {
      const response = await fetch('/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          scenarioId: current.scenarioId,
          messages: current.messages,
          valueHistory: current.valueHistory,
          coachMode: current.coachMode,
          turnCount: current.turnCount,
          approach: current.approach,
        }),
      })

      if (!response.ok) {
        throw new Error('Failed to generate feedback')
      }

      const report = (await response.json()) as FeedbackReport
      saveResult(current.scenarioId, report)
      setStatus('ended')
      onFeedbackReady(report)
    } catch (error) {
      console.error('Feedback generation failed:', error)
      setStatus('active')
      setErrorMessage('回饋報告生成失敗。')
      setShowRetryFeedback(true)
    } finally {
      setIsGeneratingFeedback(false)
    }
  }, [
    endSession,
    isGeneratingFeedback,
    onFeedbackReady,
    saveResult,
    scenario.id,
    setStatus,
  ])

  const handleSend = useCallback(
    async (content: string) => {
      setErrorMessage(null)
      setShowRetryFeedback(false)
      setSuggestedResponses([])

      try {
        const result = await sendMessage(content)
        const activeSession = useSessionStore.getState().session
        if (!result || !activeSession || activeSession.scenarioId !== scenario.id) return

        if (activeSession.coachMode) {
          setLatestHint(result.evaluation.coachHint ?? null)
        } else {
          setLatestHint(null)
        }

        // Clear any previous suggested responses after sending
        setSuggestedResponses([])

        if (result.evaluation.triggerEvent === 'safety_alert') {
          addSystemMessage(SAFETY_ALERT_MESSAGE)
        }

        if (result.evaluation.triggerEvent === 'ethics_warning') {
          addSystemMessage(ETHICS_WARNING_MESSAGE)
        }

        if (result.ended || result.evaluation.triggerEvent === 'session_end') {
          await handleEndSession()
        }
      } catch (error) {
        console.error('Send message failed:', error)
        const message = error instanceof Error ? error.message : '未知錯誤'
        if (message.includes('Evaluation')) {
          setErrorMessage('評估回應失敗，請重新送出訊息。')
        } else if (message.includes('Chat')) {
          setErrorMessage('個案回應生成失敗，請重新送出訊息。')
        } else {
          setErrorMessage('連線異常，請確認網路狀態後重試。')
        }
      }
    },
    [addSystemMessage, handleEndSession, scenario.id, sendMessage]
  )

  if (!currentSession) {
    return (
      <div className="px-4 py-8">
        <div className="mx-auto max-w-3xl">
          <Alert className="border-amber-200 bg-amber-50 text-amber-900">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>找不到進行中的演練</AlertTitle>
            <AlertDescription>
              <p>目前沒有可用的對話 session，請先返回情境頁開始演練。</p>
              <div className="mt-3">
                <Button
                  asChild
                  variant="outline"
                  className="border-amber-300 bg-white text-amber-900 hover:bg-amber-100"
                >
                  <Link href={`/play/${scenario.id}`}>返回情境簡報</Link>
                </Button>
              </div>
            </AlertDescription>
          </Alert>
        </div>
      </div>
    )
  }

  return (
    <div className="px-3 py-4 sm:px-6 sm:py-6">
      <div className="mx-auto flex max-w-5xl flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
          <div className="flex items-center gap-2 text-sm text-slate-700 sm:text-base">
            <Button
              asChild
              variant="ghost"
              size="sm"
              className="h-8 px-2 text-slate-600 hover:bg-slate-100 hover:text-slate-800"
            >
              <Link href="/scenarios">← 情境列表</Link>
            </Button>
            <span className="font-semibold text-slate-900">
              {scenario.id} {scenario.title}
            </span>
          </div>
          <div className="flex items-center gap-2">
            {isStreaming && (
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="border-slate-300"
                onClick={stopStreaming}
                aria-label="停止角色回應"
              >
                <Square className="h-3.5 w-3.5" />
                停止回應
              </Button>
            )}
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="border-red-300 bg-red-50 text-red-700 hover:bg-red-100"
              onClick={() => setShowEndConfirm(true)}
              disabled={isGeneratingFeedback}
              aria-label="結束演練"
            >
              {isGeneratingFeedback ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Flag className="h-3.5 w-3.5" />
              )}
              結束演練
            </Button>
          </div>
        </div>

        <Dialog open={showEndConfirm} onOpenChange={setShowEndConfirm}>
          <DialogContent showCloseButton={false}>
            <DialogHeader>
              <DialogTitle>確定要結束這次晤談嗎？</DialogTitle>
              <DialogDescription className="leading-relaxed text-slate-600">
                結束後將產生回饋報告，你可以查看這次練習的評估結果。
                {currentTurn < 5 && (
                  <span className="mt-2 block text-amber-600">
                    提醒：目前僅進行了 {currentTurn} 回合，回饋報告的參考價值可能有限。
                  </span>
                )}
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => setShowEndConfirm(false)}
              >
                繼續對話
              </Button>
              <Button
                type="button"
                className="bg-red-600 text-white hover:bg-red-700"
                onClick={() => void handleEndSession()}
                disabled={isGeneratingFeedback}
              >
                結束並查看回饋
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        <ValueDashboard
          values={currentSession.currentValues}
          previousValues={previousValues}
        />

        {shouldShowTurnWarning && (
          <Alert className="border-amber-300 bg-amber-50 text-amber-800">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>回合提醒</AlertTitle>
            <AlertDescription>
              {currentSession.turnCount === currentSession.maxTurns - 1
                ? '⏳ 這是最後一回合了！'
                : `⏳ 剩下最後 ${remainingTurns} 回合，請把握機會完成晤談重點。`}
            </AlertDescription>
          </Alert>
        )}

        {errorMessage && (
          <Alert variant="destructive" className="border-red-300 bg-red-50 text-red-700">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>操作失敗</AlertTitle>
            <AlertDescription className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <span>{errorMessage}</span>
              <Button
                size="sm"
                variant="outline"
                className="border-red-300 text-red-700 hover:bg-red-100"
                onClick={() => setErrorMessage(null)}
              >
                知道了
              </Button>
            </AlertDescription>
          </Alert>
        )}

        {showRetryFeedback && (
          <div className="flex justify-end">
            <Button
              type="button"
              className="bg-teal-600 text-white hover:bg-teal-700"
              onClick={() => {
                setShowRetryFeedback(false)
                void handleEndSession()
              }}
              disabled={isGeneratingFeedback}
            >
              重試生成報告
            </Button>
          </div>
        )}

        {isGeneratingFeedback && (
          <Alert className="border-teal-200 bg-teal-50 text-teal-800">
            <Loader2 className="h-4 w-4 animate-spin" />
            <AlertTitle>回饋報告生成中</AlertTitle>
            <AlertDescription>系統正在分析你的對話內容，請稍候...</AlertDescription>
          </Alert>
        )}

        <Card className="overflow-hidden border-slate-200 py-0 shadow-sm">
          <CardContent className="flex min-h-[60vh] flex-col p-0">
            <div
              className={cn(
                'flex items-center justify-between border-b border-slate-200 bg-slate-50 px-4 py-2 text-sm',
                isNearTurnLimit ? 'text-amber-600' : 'text-slate-500'
              )}
            >
              <span>
                回合 {currentTurn} / {maxTurns}
              </span>
              <div className="flex items-center gap-3">
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setShowBgPicker(!showBgPicker)}
                    className={cn(
                      "flex items-center gap-1 rounded px-1.5 py-0.5 text-xs transition-colors",
                      chatBgId !== 'none'
                        ? "bg-teal-100 text-teal-700"
                        : "text-slate-400 hover:text-slate-600"
                    )}
                    aria-label="切換聊天室背景"
                  >
                    <ImageIcon className="h-3 w-3" />
                    背景
                  </button>
                  {showBgPicker && (
                    <div className="absolute right-0 top-full z-20 mt-1 flex flex-col gap-1 rounded-lg border border-slate-200 bg-white p-2 shadow-lg">
                      {CHAT_BACKGROUNDS.map((bg) => (
                        <button
                          key={bg.id}
                          type="button"
                          onClick={() => {
                            setChatBgId(bg.id)
                            setShowBgPicker(false)
                          }}
                          className={cn(
                            "whitespace-nowrap rounded px-3 py-1.5 text-left text-xs transition-colors",
                            chatBgId === bg.id
                              ? "bg-teal-50 font-medium text-teal-700"
                              : "text-slate-600 hover:bg-slate-50"
                          )}
                        >
                          {bg.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
                <div className="h-1.5 w-32 overflow-hidden rounded-full bg-slate-200">
                  <div
                    className={cn(
                      'h-full rounded-full transition-all duration-300',
                      isNearTurnLimit ? 'bg-amber-500' : 'bg-teal-500'
                    )}
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </div>
            </div>
            <div
              ref={messageViewportRef}
              onScroll={handleScroll}
              role="log"
              aria-live="polite"
              aria-label="對話訊息"
              className="relative flex-1 space-y-4 overflow-y-auto bg-slate-50 px-4 py-4 sm:px-6"
            >
              {chatBgId !== 'none' && (
                <>
                  <Image
                    src={CHAT_BACKGROUNDS.find((bg) => bg.id === chatBgId)?.src ?? ''}
                    alt=""
                    fill
                    className="pointer-events-none object-cover"
                    aria-hidden="true"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-white/75" aria-hidden="true" />
                </>
              )}
              {messages.length === 0 && (
                <div className="rounded-xl border border-slate-200 bg-white p-4">
                  <p className="text-xs font-medium tracking-wide text-slate-500">
                    開場場景
                  </p>
                  <p className="mt-2 whitespace-pre-wrap text-sm italic leading-relaxed text-slate-600">
                    {scenario.briefing.openingScene}
                  </p>
                  <p className="mt-2 text-xs text-slate-500">
                    試著先用一句溫和開場，讓個案感到安全。
                  </p>
                </div>
              )}

              {messages.map((message) => {
                if (message.role === 'system') {
                  const isSafetyNotice = message.content.includes('1925')
                  const Icon = isSafetyNotice ? ShieldAlert : OctagonAlert
                  const title = isSafetyNotice ? '安全提醒' : '倫理提醒'

                  return (
                    <Alert
                      key={message.id}
                      className="border-amber-300 bg-amber-50 text-amber-900"
                    >
                      <Icon className="h-4 w-4" />
                      <AlertTitle>{title}</AlertTitle>
                      <AlertDescription>
                        <p className="whitespace-pre-wrap leading-relaxed">
                          {message.content}
                        </p>
                      </AlertDescription>
                    </Alert>
                  )
                }

                const turnEvaluation =
                  message.role === 'user' ? getTurnEvaluation(message.turn) : undefined

                return (
                  <ChatBubble
                    key={message.id}
                    role={message.role}
                    content={message.content}
                    characterName={scenario.character.name}
                    moduleColor={module?.color}
                    actionTag={turnEvaluation?.actionTag}
                    actionTagLabel={turnEvaluation?.actionTagLabel}
                  />
                )
              })}

              {isStreaming &&
                (messages.length === 0 ||
                  messages[messages.length - 1]?.role !== 'assistant') && (
                  <ChatBubble
                    role="assistant"
                    content=""
                    characterName={scenario.character.name}
                    moduleColor={module?.color}
                    isStreaming
                  />
                )}

              {isStreaming && (
                <div className="flex items-center gap-2 px-1 py-3 text-slate-400">
                  <div className="flex gap-1">
                    <span
                      className="h-2 w-2 animate-bounce rounded-full bg-slate-300"
                      style={{ animationDelay: '0ms' }}
                    />
                    <span
                      className="h-2 w-2 animate-bounce rounded-full bg-slate-300"
                      style={{ animationDelay: '150ms' }}
                    />
                    <span
                      className="h-2 w-2 animate-bounce rounded-full bg-slate-300"
                      style={{ animationDelay: '300ms' }}
                    />
                  </div>
                  <span className="text-sm">{scenario.character.name} 正在思考...</span>
                </div>
              )}

              {currentSession.coachMode && latestHint && <CoachHint hint={latestHint} />}
            </div>

            {/* Help Card Suggested Responses */}
            {suggestedResponses.length > 0 && !isStreaming && !isGeneratingFeedback && (
              <div className="border-t border-purple-200 bg-purple-50/50 px-3 py-3 sm:px-4">
                <p className="mb-2 flex items-center gap-1.5 text-xs font-medium text-purple-600">
                  <HandHelping className="h-3.5 w-3.5" />
                  求助卡建議 — 選擇一個回應，或自行輸入：
                </p>
                <div className="flex flex-col gap-1.5">
                  {suggestedResponses.map((response, index) => (
                    <button
                      key={index}
                      type="button"
                      className="rounded-lg border border-purple-200 bg-white px-3 py-2 text-left text-sm leading-relaxed text-slate-700 transition-all hover:border-purple-400 hover:bg-purple-50 hover:text-purple-900 active:scale-[0.99]"
                      onClick={() => {
                        setSuggestedResponses([])
                        void handleSend(response)
                      }}
                    >
                      {response}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="border-t border-slate-200 bg-white px-3 py-3 sm:px-4">
              <div className="flex items-end gap-2">
                <div className="flex-1">
                  <ChatInput
                    onSend={handleSend}
                    disabled={isStreaming || isGeneratingFeedback}
                    placeholder={suggestedResponses.length > 0
                      ? "也可以自己輸入回應..."
                      : "輸入你的回應，按 Enter 送出（Shift+Enter 換行）"}
                  />
                </div>
                <button
                  type="button"
                  onClick={() => void handleHelpCard()}
                  disabled={isStreaming || isGeneratingFeedback || isRequestingHelp || helpCardCount <= 0 || suggestedResponses.length > 0 || currentSession.messages.length === 0}
                  className={cn(
                    "mb-0.5 flex flex-col items-center gap-0.5 rounded-lg border-2 px-3 py-2 text-xs font-medium transition-all",
                    helpCardCount > 0 && !isRequestingHelp && suggestedResponses.length === 0
                      ? "border-purple-300 bg-purple-50 text-purple-700 hover:border-purple-400 hover:bg-purple-100 active:scale-95"
                      : "border-slate-200 bg-slate-50 text-slate-400 cursor-not-allowed"
                  )}
                  title={helpCardCount <= 0 ? "求助卡已用完" : `剩餘 ${helpCardCount} 次`}
                  aria-label={`求助卡（剩餘 ${helpCardCount} 次）`}
                >
                  {isRequestingHelp ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Sparkles className="h-4 w-4" />
                  )}
                  <span>求助</span>
                  <span className={cn(
                    "rounded-full px-1.5 py-0.5 text-[10px]",
                    helpCardCount > 0 ? "bg-purple-200 text-purple-800" : "bg-slate-200 text-slate-500"
                  )}>
                    {helpCardCount}
                  </span>
                </button>
              </div>
              <p aria-live="polite" className="mt-2 text-right text-xs text-slate-500">
                回合 {currentSession.turnCount}/{currentSession.maxTurns}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
