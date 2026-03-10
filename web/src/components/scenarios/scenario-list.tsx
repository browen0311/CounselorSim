'use client'

import { useEffect, useMemo } from 'react'
import type { Scenario, Module } from '@/types/scenario'
import { MODULES } from '@/data/modules'
import { ScenarioCard } from './scenario-card'
import { useProgressStore } from '@/stores/progress-store'
import { cn } from '@/lib/utils'
import { Search } from 'lucide-react'

interface ScenarioListProps {
  initialScenarios: Scenario[]
  activeModuleId?: string
  difficulty?: string
  status?: string
}

export function ScenarioList({ 
  initialScenarios, 
  activeModuleId, 
  difficulty, 
  status 
}: ScenarioListProps) {
  const initProgress = useProgressStore((state) => state.init)
  const getProgress = useProgressStore((state) => state.getProgress)
  const initialized = useProgressStore((state) => state.initialized)
  
  useEffect(() => {
    initProgress()
  }, [initProgress])

  // Filter logic
  const filteredScenarios = useMemo(() => {
    return initialScenarios.filter(scenario => {
      // 1. Module Filter
      if (activeModuleId && activeModuleId !== 'all' && scenario.moduleId !== activeModuleId) {
        return false
      }

      // 2. Difficulty Filter
      if (difficulty && difficulty !== 'all' && scenario.difficulty !== difficulty) {
        return false
      }

      // 3. Status Filter
      if (status && status !== 'all' && initialized) {
        const progress = getProgress(scenario.id)
        const isCompleted = progress && progress.attempts > 0
        
        if (status === 'completed' && !isCompleted) return false
        if (status === 'new' && isCompleted) return false
      }

      return true
    })
  }, [initialScenarios, activeModuleId, difficulty, status, initialized, getProgress])

  const filteredModules = useMemo(() => {
    const activeModules = activeModuleId && activeModuleId !== 'all'
      ? MODULES.filter(m => m.id === activeModuleId)
      : MODULES

    // Only show modules that have at least one filtered scenario
    return activeModules.filter(module => 
      filteredScenarios.some(s => s.moduleId === module.id)
    )
  }, [activeModuleId, filteredScenarios])

  if (initialized && filteredScenarios.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 px-4 text-center bg-white border border-dashed border-slate-300 rounded-2xl">
        <div className="w-16 h-16 bg-slate-50 text-slate-300 rounded-full flex items-center justify-center mb-4">
          <Search className="w-8 h-8" />
        </div>
        <h3 className="text-xl font-bold text-slate-800 mb-2">沒有符合條件的情境</h3>
        <p className="text-slate-500 max-w-xs mx-auto">
          試著調整或清除篩選條件，以尋找更多練習機會。
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-12">
      {filteredModules.map((module) => {
        const scenariosInModule = filteredScenarios.filter(s => s.moduleId === module.id)
        
        // Group into base and extended (from the filtered list)
        const baseScenarios = scenariosInModule.filter(s => !s.isExtended)
        
        return (
          <section key={module.id}>
            <div className="flex items-center gap-3 mb-6">
              <div className={cn("w-1.5 h-6 rounded-full", getModuleColorClass(module.id))} />
              <h2 className="text-xl font-bold text-slate-800">
                {module.id} {module.name}
              </h2>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {baseScenarios.map((base) => (
                <div key={base.id} className="space-y-4">
                  <ScenarioCard scenario={base} module={module} />
                  
                  {/* Extended scenarios for this base (only if they are in the filtered list) */}
                  {scenariosInModule
                    .filter(s => s.isExtended && s.parentScenarioId === base.id)
                    .map(ext => (
                      <ScenarioCard key={ext.id} scenario={ext} module={module} />
                    ))
                  }
                </div>
              ))}
              
              {/* Orphans: Extended scenarios whose parent is filtered out but they are kept (should not happen with current logic but for safety) */}
              {scenariosInModule
                .filter(s => s.isExtended && !baseScenarios.some(b => b.id === s.parentScenarioId))
                .map(orphan => (
                  <div key={orphan.id} className="space-y-4">
                    <ScenarioCard scenario={orphan} module={module} />
                  </div>
                ))
              }
            </div>
          </section>
        )
      })}
    </div>
  )
}

function getModuleColorClass(moduleId: string) {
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
