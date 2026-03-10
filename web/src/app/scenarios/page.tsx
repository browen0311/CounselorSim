import { Suspense } from 'react'
import { getAllScenarios, getBaseScenarios } from '@/data/scenarios'
import { MODULES } from '@/data/modules'
import { ModuleFilter } from '@/components/scenarios/module-filter'
import { ScenarioList } from '@/components/scenarios/scenario-list'
import { ProgressSummary } from '@/components/scenarios/progress-summary'

export const metadata = {
  title: '選擇練習情境 | 輔你同行 CounselorSim',
}

export default async function ScenariosPage({
  searchParams,
}: {
  searchParams: Promise<{ module?: string; difficulty?: string; status?: string }>
}) {
  const allScenarios = await getAllScenarios()
  const baseScenarios = await getBaseScenarios()
  const { module: activeModuleId, difficulty, status } = await searchParams

  return (
    <main className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8 text-center sm:text-left">
          <h1 className="text-3xl font-bold text-slate-900 mb-2">選擇練習情境</h1>
          <p className="text-lg text-slate-600">
            從你最想挑戰的議題開始，每個情境約 10-15 分鐘
          </p>
        </div>

        {/* Progress Summary */}
        <ProgressSummary totalBaseScenarios={baseScenarios.length} />

        {/* Main Content with Sidebar on Desktop */}
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar / Top Filter */}
          <aside className="lg:w-64 flex-shrink-0">
            <div className="sticky top-24">
              <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-4 hidden lg:block">
                篩選條件
              </h2>
              <Suspense fallback={<div className="h-48 bg-slate-100 animate-pulse rounded-xl mb-8" />}>
                <ModuleFilter />
              </Suspense>
            </div>
          </aside>

          {/* Scenario List */}
          <div className="flex-1">
            <ScenarioList 
              initialScenarios={JSON.parse(JSON.stringify(allScenarios))} 
              activeModuleId={activeModuleId}
              difficulty={difficulty}
              status={status}
            />
          </div>
        </div>
      </div>
    </main>
  )
}
