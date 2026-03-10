'use client'

import { useEffect, useState } from 'react'
import { useProgressStore } from '@/stores/progress-store'
import { Card, CardContent } from '@/components/ui/card'
import { CheckCircle2, Trophy, BarChart3, Star } from 'lucide-react'
import { cn } from '@/lib/utils'

interface ProgressSummaryProps {
  totalBaseScenarios: number
}

export function ProgressSummary({ totalBaseScenarios }: ProgressSummaryProps) {
  const initialized = useProgressStore((state) => state.initialized)
  const getGlobalStats = useProgressStore((state) => state.getGlobalStats)
  const [stats, setStats] = useState({ completedCount: 0, totalAttempts: 0, averageScore: 0 })

  useEffect(() => {
    if (initialized) {
      setStats(getGlobalStats())
    }
  }, [initialized, getGlobalStats])

  if (!initialized) {
    return <div className="h-24 bg-white border border-slate-200 rounded-xl animate-pulse mb-8" />
  }

  if (stats.totalAttempts === 0) {
    return (
      <div className="bg-white border border-slate-200 rounded-xl px-6 py-8 text-center mb-8 shadow-sm">
        <div className="inline-flex items-center justify-center w-12 h-12 bg-teal-50 text-teal-600 rounded-full mb-3">
          <Star className="w-6 h-6 fill-teal-600" />
        </div>
        <h3 className="text-lg font-semibold text-slate-800">歡迎來到輔你同行！</h3>
        <p className="text-slate-500">目前還沒有練習紀錄，從選擇第一個情境開始磨練你的輔導技巧吧！</p>
      </div>
    )
  }

  return (
    <div className="bg-white border border-slate-200 rounded-xl px-6 py-4 mb-8 shadow-sm">
      <div className="flex flex-col sm:flex-row items-center justify-around gap-4 sm:gap-8 divide-y sm:divide-y-0 sm:divide-x divide-slate-100">
        {/* Completed Count */}
        <div className="flex items-center gap-4 w-full sm:w-auto justify-center sm:justify-start py-3 sm:py-0">
          <div className="p-2 bg-teal-50 text-teal-600 rounded-lg">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs text-slate-500 font-medium">已完成情境</div>
            <div className="text-xl font-bold text-slate-900">
              {stats.completedCount} <span className="text-sm font-normal text-slate-400">/ {totalBaseScenarios}</span>
            </div>
          </div>
        </div>

        {/* Total Attempts */}
        <div className="flex items-center gap-4 w-full sm:w-auto justify-center sm:justify-start py-3 sm:py-0 sm:pl-8">
          <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
            <BarChart3 className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs text-slate-500 font-medium">總練習次數</div>
            <div className="text-xl font-bold text-slate-900">{stats.totalAttempts} 次</div>
          </div>
        </div>

        {/* Average Score */}
        <div className="flex items-center gap-4 w-full sm:w-auto justify-center sm:justify-start py-3 sm:py-0 sm:pl-8">
          <div className="p-2 bg-amber-50 text-amber-600 rounded-lg">
            <Trophy className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs text-slate-500 font-medium">平均分數</div>
            <div className="text-xl font-bold text-slate-900">
              {stats.averageScore} <span className="text-sm font-normal text-slate-400">分</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
