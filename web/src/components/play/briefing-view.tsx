'use client'

import Link from 'next/link'
import { ArrowLeft, BookOpenText, HandHelping, Target } from 'lucide-react'
import { getModule } from '@/data/modules'
import { useProgressStore } from '@/stores/progress-store'
import type { Scenario } from '@/types/scenario'
import type { CounselingApproach } from '@/types/chat'
import { APPROACH_META } from '@/types/chat'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { Switch } from '@/components/ui/switch'
import { cn } from '@/lib/utils'

interface BriefingViewProps {
  scenario: Scenario
  coachMode: boolean
  onCoachModeChange: (enabled: boolean) => void
  guidedMode: boolean
  onGuidedModeChange: (enabled: boolean) => void
  approach: CounselingApproach
  onApproachChange: (approach: CounselingApproach) => void
  onStart: () => void
}

const DIFFICULTY_LABELS: Record<Scenario['difficulty'], string> = {
  beginner: '初階',
  intermediate: '中階',
  advanced: '進階',
}

const APPROACHES: CounselingApproach[] = ['integrative', 'person_centered', 'sfbt', 'cbt']

export function BriefingView({
  scenario,
  coachMode,
  onCoachModeChange,
  guidedMode,
  onGuidedModeChange,
  approach,
  onApproachChange,
  onStart,
}: BriefingViewProps) {
  const module = getModule(scenario.moduleId)
  const initialized = useProgressStore((state) => state.initialized)
  const progress = useProgressStore((state) => state.scenarios[scenario.id])

  return (
    <div className="px-4 py-6 sm:px-6 sm:py-8 lg:py-10">
      <div className="mx-auto max-w-4xl">
        <Card className="border-slate-200 shadow-sm">
          <CardHeader className="space-y-4 pb-4">
            <div className="flex flex-wrap items-center gap-3">
              <div
                className="flex h-9 w-9 items-center justify-center rounded-lg text-sm font-bold text-white"
                style={{ backgroundColor: module?.color ?? '#64748b' }}
                aria-hidden="true"
              >
                {scenario.moduleId}
              </div>
              <Badge variant="outline" className="border-slate-300 text-slate-700">
                情境 {scenario.id}
              </Badge>
              <Badge variant="secondary">{DIFFICULTY_LABELS[scenario.difficulty]}</Badge>
            </div>
            <CardTitle className="text-xl text-slate-900 sm:text-2xl">
              📋 情境簡報：{scenario.title}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <section className="space-y-3 text-slate-700">
              <p>
                <span className="font-semibold text-slate-900">【個案】</span>{' '}
                {scenario.briefing.client}
              </p>
              <p>
                <span className="font-semibold text-slate-900">【轉介來源】</span>{' '}
                {scenario.briefing.referralSource}
              </p>
              <div className="space-y-2">
                <p className="font-semibold text-slate-900">【已知資訊】</p>
                <ul className="list-disc space-y-1 pl-5 text-sm leading-relaxed sm:text-base">
                  {scenario.briefing.knownInfo.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <p>
                <span className="font-semibold text-slate-900">【地點】</span>{' '}
                {scenario.briefing.location}
              </p>
            </section>

            <section className="space-y-2">
              <p className="font-semibold text-slate-900">【核心挑戰】</p>
              <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
                {scenario.briefing.objective}
              </p>
              <ul className="list-disc space-y-1 pl-5 text-sm leading-relaxed text-slate-700 sm:text-base">
                {scenario.coreChallenges.map((challenge) => (
                  <li key={challenge}>{challenge}</li>
                ))}
              </ul>
              {scenario.safetyTopics && scenario.safetyTopics.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-2">
                  {scenario.safetyTopics.map((topic) => (
                    <Badge
                      key={topic}
                      variant="outline"
                      className="border-red-200 bg-red-50 text-xs text-red-700"
                    >
                      ⚠️ {topic}
                    </Badge>
                  ))}
                </div>
              )}
            </section>

            {scenario.trainingAbilities && scenario.trainingAbilities.length > 0 && (
              <section className="space-y-2">
                <p className="font-semibold text-slate-900">【重點訓練技巧】</p>
                <div className="flex flex-wrap gap-2">
                  {scenario.trainingAbilities.map((ability) => (
                    <Badge
                      key={ability}
                      variant="outline"
                      className="border-teal-200 bg-teal-50 text-xs text-teal-700"
                    >
                      {ability}
                    </Badge>
                  ))}
                </div>
              </section>
            )}

            <Separator />

            <section className="rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3">
              <p className="text-xs font-medium tracking-wide text-slate-500">場景描述</p>
              <p className="mt-2 whitespace-pre-wrap text-sm italic leading-relaxed text-slate-600 sm:text-base">
                {scenario.briefing.openingScene}
              </p>
            </section>

            {initialized && progress && progress.attempts > 0 && (
              <section className="rounded-lg border border-teal-200 bg-teal-50 px-4 py-3">
                <p className="text-sm text-teal-800">
                  📊 你之前最好的成績：
                  <span className="font-bold"> {progress.bestScore} 分</span>
                  （已練習 {progress.attempts} 次）
                </p>
              </section>
            )}

            <section className="space-y-3">
              <p className="font-semibold text-slate-900">【輔導取向】選擇你想練習的理論框架</p>
              <div className="grid gap-2 sm:grid-cols-2">
                {APPROACHES.map((a) => {
                  const meta = APPROACH_META[a]
                  const isSelected = approach === a
                  return (
                    <button
                      key={a}
                      type="button"
                      onClick={() => onApproachChange(a)}
                      className={cn(
                        'rounded-lg border-2 px-3 py-2.5 text-left transition-all',
                        isSelected
                          ? 'border-teal-500 bg-teal-50 shadow-sm'
                          : 'border-slate-200 bg-white hover:border-slate-300'
                      )}
                    >
                      <p className="flex items-center gap-1.5 text-sm font-semibold text-slate-900">
                        <span>{meta.icon}</span>
                        {meta.label}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-slate-500">
                        {meta.description}
                      </p>
                      <div className="mt-2 flex flex-wrap gap-1">
                        {meta.keyTechniques.map((t) => (
                          <span
                            key={t}
                            className="rounded-full bg-slate-100 px-1.5 py-0.5 text-[10px] text-slate-600"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </button>
                  )
                })}
              </div>
            </section>

            <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3">
              <div className="flex items-center justify-between gap-3">
                <div className="space-y-1">
                  <p className="flex items-center gap-2 font-semibold text-amber-800">
                    <Target className="h-4 w-4" />
                    教練模式
                  </p>
                  <p className="text-sm text-amber-700">
                    開啟後，每回合會提供即時策略提示。
                  </p>
                </div>
                <Switch
                  checked={coachMode}
                  onCheckedChange={onCoachModeChange}
                  aria-label="切換教練模式"
                />
              </div>
            </div>

            <div className={cn(
              "rounded-xl border px-4 py-3",
              guidedMode
                ? "border-purple-200 bg-purple-50"
                : "border-slate-200 bg-slate-50"
            )}>
              <div className="flex items-center justify-between gap-3">
                <div className="space-y-1">
                  <p className={cn(
                    "flex items-center gap-2 font-semibold",
                    guidedMode ? "text-purple-800" : "text-slate-700"
                  )}>
                    <HandHelping className="h-4 w-4" />
                    引導選項模式
                  </p>
                  <p className={cn(
                    "text-sm",
                    guidedMode ? "text-purple-700" : "text-slate-500"
                  )}>
                    開啟後，每回合 AI 會提供 3 個建議回應供你選擇。
                  </p>
                </div>
                <Switch
                  checked={guidedMode}
                  onCheckedChange={onGuidedModeChange}
                  aria-label="切換引導選項模式"
                />
              </div>
              {guidedMode && (
                <p className="mt-2 rounded-lg bg-purple-100 px-3 py-2 text-xs leading-relaxed text-purple-600">
                  ⚠️ 提醒：引導選項模式會降低練習效果。自己組織回應才能真正鍛鍊輔導能力，建議在熟悉系統操作後關閉此模式。
                </p>
              )}
            </div>

            <div className="space-y-3">
              <Button
                type="button"
                className="h-11 w-full bg-teal-600 text-white hover:bg-teal-700"
                onClick={onStart}
                aria-label="開始演練"
              >
                <BookOpenText className="h-4 w-4" />
                開始演練
              </Button>
              <Button
                asChild
                variant="ghost"
                className="w-full text-slate-600 hover:bg-slate-100 hover:text-slate-800"
              >
                <Link href="/scenarios">
                  <ArrowLeft className="h-4 w-4" />
                  返回情境列表
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
