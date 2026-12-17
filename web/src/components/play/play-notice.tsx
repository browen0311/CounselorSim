'use client'

import { AlertCircle, Info } from 'lucide-react'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { describeAiError, isTrialLimitError } from '@/lib/api-error'
import { CONTACT_EMAIL, CONTACT_MAILTO, REPO_URL } from '@/lib/site-info'

export interface PlayNotice {
  type: 'error' | 'trial-limit'
  message: string
  /** 回饋報告生成失敗時，讓使用者可以直接重試 */
  canRetryFeedback?: boolean
}

export function createPlayNotice(
  error: unknown,
  { prefix = '', suffix = '', canRetryFeedback = false } = {}
): PlayNotice {
  if (isTrialLimitError(error)) {
    return { type: 'trial-limit', message: error.message, canRetryFeedback }
  }
  return { type: 'error', message: `${prefix}${describeAiError(error)}${suffix}`, canRetryFeedback }
}

interface PlayNoticeAlertProps {
  notice: PlayNotice
  onDismiss: () => void
}

export function PlayNoticeAlert({ notice, onDismiss }: PlayNoticeAlertProps) {
  if (notice.type === 'error') {
    return (
      <Alert variant="destructive" className="border-red-300 bg-red-50 text-red-700">
        <AlertCircle className="h-4 w-4" />
        <AlertTitle>操作失敗</AlertTitle>
        <AlertDescription className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <span>{notice.message}</span>
          <Button
            size="sm"
            variant="outline"
            className="border-red-300 text-red-700 hover:bg-red-100"
            onClick={onDismiss}
          >
            知道了
          </Button>
        </AlertDescription>
      </Alert>
    )
  }

  return (
    <Alert className="border-amber-300 bg-amber-50 text-amber-900">
      <Info className="h-4 w-4" />
      <AlertTitle>試用額度已用完</AlertTitle>
      <AlertDescription className="text-amber-900">
        <p className="leading-relaxed">
          {notice.message}這個公開版只開放少量試用，額度每天午夜重新計算。想不受限制地使用，可以下載原始碼自行架設，或來信{' '}
          <a href={CONTACT_MAILTO} className="break-all underline underline-offset-2">
            {CONTACT_EMAIL}
          </a>{' '}
          與作者聯繫。
        </p>
        <div className="mt-2 flex flex-wrap gap-2">
          <Button asChild size="sm" className="bg-teal-600 text-white hover:bg-teal-700">
            <a href={REPO_URL} target="_blank" rel="noopener noreferrer">
              自行架設
            </a>
          </Button>
          <Button size="sm" variant="outline" className="border-amber-300 bg-white" onClick={onDismiss}>
            知道了
          </Button>
        </div>
      </AlertDescription>
    </Alert>
  )
}
