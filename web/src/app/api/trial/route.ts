import { NextResponse } from 'next/server'
import { isTrialLimited } from '@/lib/access'

export const runtime = 'nodejs'
// 依執行時的環境變數回答，不在建置時算成固定值
export const dynamic = 'force-dynamic'

/** 讓簡報頁知道這個環境有沒有每日試用限制 */
export function GET() {
  return NextResponse.json({ limited: isTrialLimited() })
}
