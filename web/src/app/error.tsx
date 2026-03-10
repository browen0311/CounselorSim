'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import { motion } from 'motion/react'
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
    // 記錄錯誤到控制台或日誌服務
    console.error('CounselorSim Application Error:', error)
  }, [error])

  return (
    <div className="flex min-h-[calc(100vh-8rem)] flex-col items-center justify-center px-4 py-12 text-center">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="max-w-md"
      >
        <div className="mb-6 text-7xl">🏮</div>
        <h1 className="mb-3 text-3xl font-bold text-slate-900 font-sans">發生了一點小狀況</h1>
        <p className="mb-4 text-lg leading-relaxed text-slate-600">
          抱歉，系統似乎出現了預期外的問題。別擔心，讓我們重新調整一下呼吸。
        </p>
        <p className="mb-8 text-sm text-slate-400 font-mono bg-slate-100 p-2 rounded break-all">
          {error.message || 'Unknown system error'}
        </p>
        
        <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Button
            onClick={() => reset()}
            className="bg-teal-600 text-white hover:bg-teal-700 h-11 px-6 shadow-sm"
          >
            <RotateCcw className="mr-2 h-4 w-4" />
            再試一次
          </Button>
          <Button
            variant="outline"
            asChild
            className="border-slate-300 text-slate-600 hover:bg-slate-50 h-11 px-6"
          >
            <Link href="/">
              <Home className="mr-2 h-4 w-4" />
              返回首頁
            </Link>
          </Button>
        </div>
      </motion.div>
    </div>
  )
}
