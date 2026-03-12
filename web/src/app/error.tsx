'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Home, RotateCcw } from 'lucide-react'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error('CounselorSim Application Error:', error)
  }, [error])

  return (
    <div className="flex min-h-[calc(100vh-8rem)] flex-col items-center justify-center px-4 py-12 text-center">
      <div className="max-w-md">
        <div className="mb-6 text-7xl">🏮</div>
        <h1 className="mb-3 text-3xl font-bold text-slate-900">發生了一點小狀況</h1>
        <p className="mb-4 text-lg leading-relaxed text-slate-600">
          抱歉，系統似乎出現了預期外的問題。別擔心，讓我們重新調整一下呼吸。
        </p>
        <p className="mb-8 rounded bg-slate-100 p-2 font-mono text-sm text-slate-400 break-all">
          {error.message || 'Unknown system error'}
        </p>

        <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Button
            onClick={() => reset()}
            className="h-11 bg-teal-600 px-6 text-white shadow-sm hover:bg-teal-700"
          >
            <RotateCcw className="mr-2 h-4 w-4" />
            再試一次
          </Button>
          <Button
            variant="outline"
            asChild
            className="h-11 border-slate-300 px-6 text-slate-600 hover:bg-slate-50"
          >
            <Link href="/">
              <Home className="mr-2 h-4 w-4" />
              返回首頁
            </Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
