import { createHash } from 'node:crypto'
import { getCache } from '@vercel/functions'
import { NextRequest, NextResponse } from 'next/server'
import { checkRateLimit } from '@/lib/rate-limit'

/**
 * 雲端用量控管：公開版每位訪客每天只能試用少量，沒有解除限制的方法。
 * 想不受限制地使用，請自行架設一份。
 *
 * - 本機開發（next dev）與 LM Studio 本地模式不花雲端額度，不限制。
 * - 自行架設成正式環境時，把環境變數 TRIAL_LIMIT 設成 off 就不限制每日次數。
 */

export type AiUsageKind = 'chat' | 'evaluate' | 'help' | 'feedback'

/**
 * 每日試用額度。一次演練是 12（初階）、16（中階）或 20（進階）回合，
 * 每回合各呼叫一次 chat 與 evaluate，結束時呼叫一次 feedback。
 * chat 24 次 = 初階 2 次，或中階、進階 1 次。
 * evaluate 與 feedback 多留一點，避免失敗重試時先用完。
 */
const TRIAL_LIMITS: Record<AiUsageKind, { perVisitor: number; siteWide: number }> = {
  chat: { perVisitor: 24, siteWide: 240 },
  evaluate: { perVisitor: 30, siteWide: 300 },
  help: { perVisitor: 10, siteWide: 100 },
  feedback: { perVisitor: 3, siteWide: 30 },
}

/** 單次請求的內容上限。正常演練最多 20 回合、每則 200 字，這裡只擋異常大的請求 */
export const MAX_MESSAGES = 100
export const MAX_MESSAGE_CHARS = 2000

const REQUESTS_PER_MINUTE = 30
// 不限次數的環境（自行架設、本機）常是整班共用一個對外 IP，放寬以免被誤擋
const REQUESTS_PER_MINUTE_UNLIMITED = 300

const COUNTER_TTL_SECONDS = 60 * 60 * 25

function getClientIp(request: NextRequest): string {
  return request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown'
}

/** 這個環境是否套用每日試用額度 */
export function isTrialLimited(): boolean {
  if (process.env.NODE_ENV !== 'production') return false
  if (process.env.AI_PROVIDER === 'local') return false
  return process.env.TRIAL_LIMIT?.trim().toLowerCase() !== 'off'
}

/** 每分鐘頻率限制。超過時回傳 429，否則回傳 null */
export function enforceRateLimit(request: NextRequest): NextResponse | null {
  const result = checkRateLimit(
    getClientIp(request),
    isTrialLimited() ? REQUESTS_PER_MINUTE : REQUESTS_PER_MINUTE_UNLIMITED
  )
  if (result.allowed) return null

  return NextResponse.json(
    { error: 'RATE_LIMITED', message: '請求過於頻繁，請稍後再試' },
    {
      status: 429,
      headers: { 'Retry-After': String(Math.ceil((result.resetAt - Date.now()) / 1000)) },
    }
  )
}

// Runtime Cache 沒有原子遞增，也可能被提早清除，所以同一台機器再記一份，取較大的值。
// 次數是大約值；真正的花費上限要在 Google AI Studio 設定。
const localCounts = new Map<string, number>()
let localCountsDay = ''

function getTaipeiDay(): string {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Taipei' }).format(new Date())
}

async function readCount(key: string): Promise<number> {
  let shared = 0
  try {
    const value = await getCache({ namespace: 'trial' }).get(key)
    if (typeof value === 'number') shared = value
  } catch (error) {
    console.error('Trial counter read failed:', error)
  }
  return Math.max(shared, localCounts.get(key) ?? 0)
}

async function writeCount(key: string, count: number): Promise<void> {
  localCounts.set(key, count)
  try {
    await getCache({ namespace: 'trial' }).set(key, count, {
      ttl: COUNTER_TTL_SECONDS,
      name: 'trial-counter',
    })
  } catch (error) {
    console.error('Trial counter write failed:', error)
  }
}

/** 每日試用額度。用完時回傳 403，否則記一次並回傳 null */
export async function enforceTrialLimit(
  request: NextRequest,
  kind: AiUsageKind
): Promise<NextResponse | null> {
  if (!isTrialLimited()) return null

  const day = getTaipeiDay()
  if (day !== localCountsDay) {
    localCounts.clear()
    localCountsDay = day
  }

  // 不直接存 IP，只存雜湊
  const visitor = createHash('sha256').update(`${day}:${getClientIp(request)}`).digest('hex').slice(0, 24)
  const visitorKey = `${day}:${kind}:${visitor}`
  const siteKey = `${day}:${kind}:all`
  const [visitorCount, siteCount] = await Promise.all([readCount(visitorKey), readCount(siteKey)])
  const limits = TRIAL_LIMITS[kind]

  if (visitorCount >= limits.perVisitor) {
    return NextResponse.json(
      { error: 'TRIAL_LIMIT_REACHED', message: '你今天的試用額度已經用完。' },
      { status: 403 }
    )
  }
  if (siteCount >= limits.siteWide) {
    return NextResponse.json(
      { error: 'TRIAL_LIMIT_REACHED', message: '今天開放給訪客的試用額度已經用完。' },
      { status: 403 }
    )
  }

  await Promise.all([writeCount(visitorKey, visitorCount + 1), writeCount(siteKey, siteCount + 1)])
  return null
}
