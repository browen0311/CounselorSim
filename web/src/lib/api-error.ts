/** 後端 API 回傳的錯誤，保留代碼供畫面判斷要顯示什麼 */
export class ApiError extends Error {
  constructor(
    readonly code: string,
    message: string
  ) {
    super(message)
    this.name = 'ApiError'
  }
}

export async function readApiError(response: Response): Promise<ApiError> {
  const body: { error?: string; message?: string } | null = await response.json().catch(() => null)
  return new ApiError(body?.error ?? `HTTP_${response.status}`, body?.message ?? `HTTP ${response.status}`)
}

export function isTrialLimitError(error: unknown): error is ApiError {
  return error instanceof ApiError && error.code === 'TRIAL_LIMIT_REACHED'
}

/** 轉成給使用者看的說明 */
export function describeAiError(error: unknown): string {
  if (!(error instanceof ApiError)) return '連線異常，請確認網路狀態後重試。'
  if (error.code === 'RATE_LIMITED') return '送出太頻繁了，請等一分鐘再試。'
  return 'AI 暫時無法回應，請稍後再試。如果一直發生，請通知網站管理者。'
}
