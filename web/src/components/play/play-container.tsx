'use client'

import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import type { FeedbackReport } from '@/types/feedback'
import type { Scenario } from '@/types/scenario'
import type { CounselingApproach } from '@/types/chat'
import { useProgress } from '@/hooks/use-progress'
import { useSessionStore } from '@/stores/session-store'
import { BriefingView } from '@/components/play/briefing-view'
import { ChatView } from '@/components/play/chat-view'
import { FeedbackView } from '@/components/play/feedback-view'
import type { PlayNotice } from '@/components/play/play-notice'

interface PlayContainerProps {
  scenario: Scenario
}

export function PlayContainer({ scenario }: PlayContainerProps) {
  const session = useSessionStore((state) => state.session)
  const startSession = useSessionStore((state) => state.startSession)
  const resetSession = useSessionStore((state) => state.resetSession)

  const { initialized, getProgress } = useProgress()

  const [coachMode, setCoachMode] = useState(true)
  const [approach, setApproach] = useState<CounselingApproach>('integrative')
  const [feedbackReport, setFeedbackReport] = useState<FeedbackReport | null>(null)
  const [notice, setNotice] = useState<PlayNotice | null>(null)

  const currentSession = session?.scenarioId === scenario.id ? session : null
  const status = currentSession?.status ?? 'briefing'

  const persistedReport = useMemo(() => {
    if (!initialized) return null
    const progress = getProgress(scenario.id)
    if (!progress || progress.feedbackReports.length === 0) return null
    return progress.feedbackReports[progress.feedbackReports.length - 1]
  }, [getProgress, initialized, scenario.id])

  const resolvedReport = feedbackReport ?? (status === 'ended' ? persistedReport : null)

  useEffect(() => {
    setCoachMode(true)
    setApproach('integrative')
    setFeedbackReport(null)
    setNotice(null)
  }, [scenario.id])

  useEffect(() => {
    if (status !== 'active') return

    const handleBeforeUnload = (event: BeforeUnloadEvent) => {
      event.preventDefault()
      event.returnValue = ''
    }

    window.addEventListener('beforeunload', handleBeforeUnload)
    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload)
    }
  }, [status])

  const handleStart = () => {
    setFeedbackReport(null)
    setNotice(null)
    startSession(
      scenario.id,
      scenario.initialValues,
      scenario.difficulty,
      coachMode,
      approach
    )
  }

  const handleRestart = () => {
    resetSession()
    setFeedbackReport(null)
  }

  return (
    <AnimatePresence mode="wait">
      {(status === 'active' || status === 'paused') && (
        <motion.div
          key="chat"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <ChatView
            scenario={scenario}
            onFeedbackReady={setFeedbackReport}
            notice={notice}
            onNoticeChange={setNotice}
          />
        </motion.div>
      )}

      {(status === 'generating_feedback' || status === 'ended') && (
        <motion.div
          key="feedback"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <FeedbackView
            scenario={scenario}
            report={resolvedReport}
            onRestart={handleRestart}
          />
        </motion.div>
      )}

      {status === 'briefing' && (
        <motion.div
          key="briefing"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <BriefingView
            scenario={scenario}
            coachMode={coachMode}
            onCoachModeChange={setCoachMode}
            approach={approach}
            onApproachChange={setApproach}
            onStart={handleStart}
          />
        </motion.div>
      )}
    </AnimatePresence>
  )
}
