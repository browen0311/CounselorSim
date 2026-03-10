'use client'

import Link from 'next/link'
import { motion } from 'motion/react'
import { Button } from '@/components/ui/button'
import { BookOpen, Home } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="flex min-h-[calc(100vh-8rem)] flex-col items-center justify-center px-4 py-12 text-center">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="max-w-md"
      >
        <div className="mb-6 text-7xl">🍃</div>
        <h1 className="mb-3 text-3xl font-bold text-slate-900 font-sans">哎呀，迷路了嗎？</h1>
        <p className="mb-8 text-lg leading-relaxed text-slate-600">
          學姐找不到你要找的那個頁面。別擔心，這就像輔導過程中偶爾的留白，讓我們換個方向試試看吧！
        </p>
        
        <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Button
            asChild
            className="bg-teal-600 text-white hover:bg-teal-700 h-11 px-6 shadow-sm"
          >
            <Link href="/scenarios">
              <BookOpen className="mr-2 h-4 w-4" />
              前往情境選擇
            </Link>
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
