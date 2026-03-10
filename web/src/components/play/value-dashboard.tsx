'use client'

import { useState } from 'react'
import { ChevronDown, HelpCircle } from 'lucide-react'
import type { HiddenValues, ValueKey } from '@/types/values'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip'
import { cn } from '@/lib/utils'

interface ValueDashboardProps {
  values: HiddenValues
  previousValues?: HiddenValues
}

interface ValueConfig {
  key: ValueKey
  label: string
  description: string
  progressClass: string
}

const VALUE_CONFIGS: ValueConfig[] = [
  {
    key: 'trust',
    label: '信任值',
    description:
      '個案對你的信任程度。回應越真誠、態度越一致，信任越高。',
    progressClass: '[&_[data-slot=progress-indicator]]:bg-blue-500',
  },
  {
    key: 'openness',
    label: '開放值',
    description:
      '個案願意透露內心想法的程度。需要建立安全感才會提升。',
    progressClass: '[&_[data-slot=progress-indicator]]:bg-emerald-500',
  },
  {
    key: 'emotion',
    label: '情緒值',
    description:
      '個案當下的情緒穩定程度。50 為中性，越高越穩定。',
    progressClass: '[&_[data-slot=progress-indicator]]:bg-amber-500',
  },
  {
    key: 'crisis',
    label: '危機值',
    description:
      '個案的危機風險程度。數值越高代表風險越大，需特別留意。',
    progressClass: '[&_[data-slot=progress-indicator]]:bg-red-500',
  },
]

function renderDelta(delta: number, available: boolean) {
  if (!available) {
    return <span className="text-xs text-slate-400">--</span>
  }

  if (delta === 0) {
    return <span className="text-xs text-slate-400">─</span>
  }

  if (delta > 0) {
    return <span className="text-xs font-semibold text-emerald-600">▲ {delta}</span>
  }

  return (
    <span className="text-xs font-semibold text-red-500">▼ {Math.abs(delta)}</span>
  )
}

export function ValueDashboard({ values, previousValues }: ValueDashboardProps) {
  const [open, setOpen] = useState(true)

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
      <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3">
        <p className="text-sm font-semibold text-slate-800">隱藏數值儀表板</p>
        <Button
          type="button"
          variant="ghost"
          size="sm"
          className="h-7 px-2 text-slate-600 hover:bg-slate-100 hover:text-slate-800"
          onClick={() => setOpen((prev) => !prev)}
          aria-label={open ? '收合數值儀表板' : '展開數值儀表板'}
        >
          {open ? '收合' : '展開'}
          <ChevronDown
            className={cn('h-4 w-4 transition-transform', open && 'rotate-180')}
          />
        </Button>
      </div>
      {open && (
        <TooltipProvider delayDuration={100}>
          <div className="space-y-3 px-4 py-4">
            {VALUE_CONFIGS.map((config) => {
              const value = values[config.key]
              const previousValue = previousValues?.[config.key]
              const hasPreviousValue = typeof previousValue === 'number'
              const delta = hasPreviousValue ? value - previousValue : 0
              const isCriticalCrisis = config.key === 'crisis' && value > 80

              return (
                <div key={config.key} className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5">
                      <p className="text-sm text-slate-700">{config.label}</p>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <button
                            type="button"
                            className="inline-flex items-center text-slate-400 hover:text-slate-500"
                            aria-label={`${config.label}說明`}
                            title={config.description}
                          >
                            <HelpCircle className="h-3.5 w-3.5" />
                          </button>
                        </TooltipTrigger>
                        <TooltipContent
                          side="top"
                          sideOffset={6}
                          className="max-w-xs leading-relaxed"
                        >
                          {config.description}
                        </TooltipContent>
                      </Tooltip>
                    </div>
                    <div className="flex items-center gap-2">
                      <span
                        className={cn(
                          'text-sm font-semibold text-slate-800',
                          isCriticalCrisis && 'text-red-600'
                        )}
                      >
                        {value}
                      </span>
                      {renderDelta(delta, hasPreviousValue)}
                    </div>
                  </div>
                  <Progress
                    value={value}
                    className={cn(
                      'h-2 bg-slate-200',
                      config.progressClass,
                      isCriticalCrisis &&
                        'animate-pulse [&_[data-slot=progress-indicator]]:animate-pulse'
                    )}
                  />
                </div>
              )
            })}
          </div>
        </TooltipProvider>
      )}
    </div>
  )
}
