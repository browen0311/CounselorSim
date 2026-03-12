'use client'

import Link from 'next/link'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import type { ScenarioSummary, Module } from '@/types/scenario'
import { useProgressStore } from '@/stores/progress-store'
import { cn } from '@/lib/utils'
import { Lock } from 'lucide-react'

interface ScenarioCardProps {
  scenario: ScenarioSummary
  module: Module
}

export function ScenarioCard({ scenario, module }: ScenarioCardProps) {
  const getProgress = useProgressStore((state) => state.getProgress)
  const isExtendedUnlocked = useProgressStore((state) => state.isExtendedUnlocked)
  
  const progress = getProgress(scenario.id)
  const isLocked = scenario.isExtended && scenario.parentScenarioId && !isExtendedUnlocked(scenario.parentScenarioId)

  const getDifficultyStars = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner': return '⭐'
      case 'intermediate': return '⭐⭐'
      case 'advanced': return '⭐⭐⭐'
      default: return '⭐'
    }
  }

  const getDifficultyLabel = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner': return '初階'
      case 'intermediate': return '中階'
      case 'advanced': return '進階'
      default: return '初階'
    }
  }

  const moduleColorClass = {
    'A': 'bg-red-400',
    'B': 'bg-orange-400',
    'C': 'bg-green-400',
    'D': 'bg-sky-400',
    'E': 'bg-purple-400',
    'F': 'bg-rose-400',
    'G': 'bg-teal-400',
  }[module.id] || 'bg-slate-400'

  const hoverBorderClass = {
    'A': 'hover:border-l-red-400',
    'B': 'hover:border-l-orange-400',
    'C': 'hover:border-l-green-400',
    'D': 'hover:border-l-sky-400',
    'E': 'hover:border-l-purple-400',
    'F': 'hover:border-l-rose-400',
    'G': 'hover:border-l-teal-400',
  }[module.id] || 'hover:border-l-teal-400'

  const content = (
    <Card className={cn(
      "transition-all duration-200 border-slate-200 overflow-hidden",
      isLocked 
        ? "opacity-75 grayscale-[0.5]" 
        : cn(
            "hover:shadow-md hover:-translate-y-0.5 hover:border-teal-200 hover:border-l-4 group",
            hoverBorderClass
          )
    )}>
      <CardContent className="p-0 flex items-stretch min-h-24">
        {/* Left Side: Module ID */}
        <div className={cn(
          "w-16 flex items-center justify-center text-white font-bold text-lg shrink-0",
          moduleColorClass
        )}>
          {scenario.id}
        </div>

        {/* Main Content */}
        <div className="flex-1 p-4 flex flex-col justify-between">
          <div className="space-y-1">
            <div className="flex justify-between items-start gap-4">
              <div className="flex items-center gap-1.5 min-w-0">
                {scenario.isExtended && (
                  <Badge variant="outline" className="border-teal-300 text-teal-700 bg-teal-50 text-[10px] px-1.5 py-0 shrink-0">
                    延伸
                  </Badge>
                )}
                <h3 className="font-semibold text-slate-800 line-clamp-1 group-hover:text-teal-700 transition-colors">
                  {scenario.title}
                </h3>
              </div>
              <Badge variant="secondary" className="bg-slate-100 text-slate-600 text-xs px-1.5 py-0 shrink-0">
                {getDifficultyStars(scenario.difficulty)} {getDifficultyLabel(scenario.difficulty)}
              </Badge>
            </div>
            
            {/* Added Description/Objective */}
            {scenario.briefing?.objective && (
              <p className="text-sm text-slate-500 line-clamp-1">
                {scenario.briefing.objective}
              </p>
            )}
          </div>

          <div className="flex justify-end items-center mt-3">
            {isLocked ? (
              <div className="flex items-center gap-1.5 text-slate-400 text-xs font-medium">
                <Lock className="w-3 h-3" />
                <span>完成基礎情境後解鎖</span>
              </div>
            ) : progress && progress.attempts > 0 ? (
              <Badge className="bg-teal-100 text-teal-700 border-teal-200 hover:bg-teal-100 text-xs">
                最高分：{progress.bestScore}
              </Badge>
            ) : (
              <span className="text-slate-400 text-xs">尚未嘗試</span>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  )

  if (isLocked) {
    return (
      <div className={cn("relative", scenario.isExtended && "pl-8")}>
        {scenario.isExtended && (
          <div className="absolute left-4 top-0 bottom-0 w-px bg-slate-200 -z-10" />
        )}
        {scenario.isExtended && (
          <div className="absolute left-4 top-1/2 w-4 h-px bg-slate-200 -z-10" />
        )}
        {content}
      </div>
    )
  }

  return (
    <Link href={`/play/${scenario.id}`} className={cn("block relative", scenario.isExtended && "pl-8")}>
      {scenario.isExtended && (
        <div className="absolute left-4 top-0 bottom-0 w-px bg-slate-200 -z-10" />
      )}
      {scenario.isExtended && (
        <div className="absolute left-4 top-1/2 w-4 h-px bg-slate-200 -z-10" />
      )}
      {content}
    </Link>
  )
}
