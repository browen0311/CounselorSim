'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import { MODULES } from '@/data/modules'
import { cn } from '@/lib/utils'

export function ModuleFilter() {
  const router = useRouter()
  const searchParams = useSearchParams()
  
  const currentModule = searchParams.get('module') || 'all'
  const currentDifficulty = searchParams.get('difficulty') || 'all'
  const currentStatus = searchParams.get('status') || 'all'

  const handleFilter = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString())
    if (value === 'all') {
      params.delete(key)
    } else {
      params.set(key, value)
    }
    router.push(`/scenarios?${params.toString()}`)
  }

  const getModuleColorClass = (moduleId: string) => {
    switch (moduleId) {
      case 'A': return 'bg-red-500'
      case 'B': return 'bg-orange-500'
      case 'C': return 'bg-green-500'
      case 'D': return 'bg-sky-500'
      case 'E': return 'bg-purple-500'
      case 'F': return 'bg-pink-500'
      default: return 'bg-slate-400'
    }
  }

  return (
    <div className="flex flex-col gap-6">
      {/* Module Filter */}
      <div>
        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-tight mb-3 lg:hidden">
          議題模組
        </h3>
        <div className="flex flex-row lg:flex-col gap-2 overflow-x-auto lg:overflow-x-visible pb-2 lg:pb-0 scrollbar-hide">
          <FilterButton
            label="全部模組"
            active={currentModule === 'all'}
            onClick={() => handleFilter('module', 'all')}
          />
          {MODULES.map((module) => (
            <FilterButton
              key={module.id}
              label={`${module.id} ${module.name}`}
              active={currentModule === module.id}
              onClick={() => handleFilter('module', module.id)}
              dotColor={getModuleColorClass(module.id)}
            />
          ))}
        </div>
      </div>

      {/* Difficulty Filter */}
      <div>
        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-tight mb-3">
          挑戰難度
        </h3>
        <div className="flex flex-row lg:flex-col gap-2 overflow-x-auto lg:overflow-x-visible pb-2 lg:pb-0 scrollbar-hide">
          <FilterButton
            label="全部難度"
            active={currentDifficulty === 'all'}
            onClick={() => handleFilter('difficulty', 'all')}
          />
          <FilterButton
            label="⭐ 初階"
            active={currentDifficulty === 'beginner'}
            onClick={() => handleFilter('difficulty', 'beginner')}
          />
          <FilterButton
            label="⭐⭐ 中階"
            active={currentDifficulty === 'intermediate'}
            onClick={() => handleFilter('difficulty', 'intermediate')}
          />
          <FilterButton
            label="⭐⭐⭐ 進階"
            active={currentDifficulty === 'advanced'}
            onClick={() => handleFilter('difficulty', 'advanced')}
          />
        </div>
      </div>

      {/* Status Filter */}
      <div>
        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-tight mb-3">
          完成狀態
        </h3>
        <div className="flex flex-row lg:flex-col gap-2 overflow-x-auto lg:overflow-x-visible pb-2 lg:pb-0 scrollbar-hide">
          <FilterButton
            label="全部情境"
            active={currentStatus === 'all'}
            onClick={() => handleFilter('status', 'all')}
          />
          <FilterButton
            label="✅ 已完成"
            active={currentStatus === 'completed'}
            onClick={() => handleFilter('status', 'completed')}
          />
          <FilterButton
            label="🆕 未嘗試"
            active={currentStatus === 'new'}
            onClick={() => handleFilter('status', 'new')}
          />
        </div>
      </div>
    </div>
  )
}

interface FilterButtonProps {
  label: string
  active: boolean
  onClick: () => void
  dotColor?: string
}

function FilterButton({ label, active, onClick, dotColor }: FilterButtonProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "px-4 py-2 rounded-full lg:rounded-xl border transition-all text-sm font-medium flex items-center gap-2 whitespace-nowrap text-left",
        active
          ? "bg-teal-50 border-teal-500 text-teal-700 ring-1 ring-teal-500"
          : "bg-white border-slate-200 text-slate-600 hover:border-slate-300"
      )}
    >
      {dotColor && <span className={cn("w-2 h-2 rounded-full shrink-0", dotColor)} />}
      <span className="truncate">{label}</span>
    </button>
  )
}
