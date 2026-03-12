'use client'

import dynamic from 'next/dynamic'
import { useRouter } from 'next/navigation'
import { motion } from 'motion/react'
import { ArrowRight, Home, Loader2, Printer, RotateCcw } from 'lucide-react'
import { FEEDBACK_LEVEL_COLORS, FEEDBACK_LEVEL_LABELS, type FeedbackReport } from '@/types/feedback'
import { APPROACH_META, type CounselingApproach } from '@/types/chat'
import type { Scenario } from '@/types/scenario'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { KeyMomentCard } from '@/components/play/key-moment-card'

const FeedbackDimensions = dynamic(
  () =>
    import('@/components/play/feedback-dimensions').then(
      (module) => module.FeedbackDimensions
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[320px] items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-sm text-slate-500">
        圖表載入中...
      </div>
    ),
  }
)

const ValueHistoryChart = dynamic(
  () =>
    import('@/components/play/value-history-chart').then(
      (module) => module.ValueHistoryChart
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[320px] items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-sm text-slate-500">
        曲線圖載入中...
      </div>
    ),
  }
)

interface FeedbackViewProps {
  scenario: Scenario
  report: FeedbackReport | null
  onRestart: () => void
}

export function FeedbackView({ scenario, report, onRestart }: FeedbackViewProps) {
  const router = useRouter()

  if (!report) {
    return (
      <div className="px-4 py-8 sm:px-6">
        <div className="mx-auto max-w-3xl">
          <Card className="border-slate-200 text-center shadow-sm">
            <CardContent className="py-12">
              <Loader2 className="mx-auto h-8 w-8 animate-spin text-teal-600" />
              <p className="mt-4 text-lg font-semibold text-slate-900">正在生成回饋報告...</p>
              <p className="mt-2 text-sm text-slate-600">
                系統正在整理你的對話紀錄與數值變化，請稍候。
              </p>
              <div className="mt-6">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    onRestart()
                    router.push('/scenarios')
                  }}
                >
                  先返回情境列表
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  const levelColor = FEEDBACK_LEVEL_COLORS[report.level]

  const handlePrint = () => {
    window.print()
  }

  return (
    <div className="px-4 py-6 sm:px-6 sm:py-8 print:px-0 print:py-0">
      <div className="mx-auto max-w-5xl space-y-4 print:max-w-none print:space-y-2">
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
          <Card className="border-slate-200 shadow-sm">
            <CardHeader className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <CardTitle className="text-xl text-slate-900 sm:text-2xl">
                  📊 輔導演練回饋報告
                </CardTitle>
                <Badge variant="outline" className="border-slate-300 text-slate-700">
                  {report.date}
                </Badge>
              </div>
              <div className="flex flex-wrap items-center gap-2 text-sm text-slate-600">
                <span>{scenario.id} {report.scenarioTitle} ｜ {report.difficulty} ｜ 回合：{report.turnCount}</span>
                {report.approach && report.approach in APPROACH_META && (
                  <Badge variant="outline" className="border-teal-200 bg-teal-50 text-xs text-teal-700">
                    {APPROACH_META[report.approach as CounselingApproach].icon}{' '}
                    {APPROACH_META[report.approach as CounselingApproach].label}
                  </Badge>
                )}
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-4">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-base font-semibold" style={{ color: levelColor }}>
                    {FEEDBACK_LEVEL_LABELS[report.level]}
                  </p>
                  <p className="text-lg font-bold text-slate-900">{report.overallScore}/100</p>
                </div>
                <div className="mt-3 h-3 overflow-hidden rounded-full bg-slate-200">
                  <div
                    className="h-full rounded-full transition-all"
                    style={{ width: `${report.overallScore}%`, backgroundColor: levelColor }}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.section
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
        >
          <Card className="border-slate-200 shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg text-slate-900">六大能力評量</CardTitle>
            </CardHeader>
            <CardContent>
              <FeedbackDimensions dimensions={report.dimensions} />
            </CardContent>
          </Card>
        </motion.section>

        <motion.section
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="border-slate-200 shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg text-slate-900">做得好的關鍵時刻 ✅</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {report.positiveHighlights.length === 0 && (
                <p className="text-sm text-slate-600">本次尚未偵測到明確亮點，可再多練習幾回合。</p>
              )}
              {report.positiveHighlights.map((moment, index) => (
                <KeyMomentCard
                  key={`${moment.turn}-${index}`}
                  moment={{ ...moment, isPositive: true }}
                />
              ))}
            </CardContent>
          </Card>
        </motion.section>

        <motion.section
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
        >
          <Card className="border-slate-200 shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg text-slate-900">可以更好的地方 💡</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {report.growthAreas.length === 0 && (
                <p className="text-sm text-slate-600">
                  目前沒有明顯待加強區塊，建議挑戰更高難度情境。
                </p>
              )}
              {report.growthAreas.map((moment, index) => (
                <KeyMomentCard
                  key={`${moment.turn}-${index}`}
                  moment={{ ...moment, isPositive: false }}
                />
              ))}
            </CardContent>
          </Card>
        </motion.section>

        <motion.section
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="border-slate-200 shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg text-slate-900">數值變化曲線 📈</CardTitle>
            </CardHeader>
            <CardContent>
              <ValueHistoryChart history={report.valueHistory} />
              <p className="mt-3 text-sm leading-relaxed text-slate-600">{report.valueSummary}</p>
            </CardContent>
          </Card>
        </motion.section>

        <motion.section
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
        >
          <Card className="border-slate-200 shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg text-slate-900">知識補給 📚</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {report.knowledgeNuggets.map((nugget, index) => (
                <details
                  key={`${nugget.title}-${index}`}
                  className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2"
                >
                  <summary className="cursor-pointer list-none text-sm font-semibold text-slate-800">
                    <span className="mr-1">{nugget.icon ?? '📘'}</span>
                    {nugget.title}
                    {nugget.theorySource && (
                      <span className="ml-2 inline-flex items-center rounded-full border border-purple-200 bg-purple-50 px-1.5 py-0 text-[10px] font-medium text-purple-700">
                        {nugget.theorySource}
                      </span>
                    )}
                  </summary>
                  <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-slate-700">
                    {nugget.content}
                  </p>
                </details>
              ))}
            </CardContent>
          </Card>
        </motion.section>

        <motion.section
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card className="border-slate-200 shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg text-slate-900">下一步建議</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <ul className="list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-slate-700">
                {report.nextSteps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ul>

              {report.safetyResources && report.safetyResources.length > 0 && (
                <>
                  <Separator />
                  <div>
                    <p className="text-sm font-semibold text-red-700">安全資源</p>
                    <ul className="mt-1 list-disc space-y-1 pl-5 text-sm text-slate-700">
                      {report.safetyResources.map((resource) => (
                        <li key={resource}>{resource}</li>
                      ))}
                    </ul>
                  </div>
                </>
              )}
            </CardContent>
          </Card>
        </motion.section>

        <div className="flex flex-col gap-2 pb-4 sm:flex-row sm:justify-end print:hidden">
          <Button
            type="button"
            variant="outline"
            onClick={handlePrint}
            className="border-slate-300 bg-white"
          >
            <Printer className="h-4 w-4" />
            列印報告
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={onRestart}
            className="border-slate-300 bg-white"
          >
            <RotateCcw className="h-4 w-4" />
            再試一次
          </Button>
          <Button
            type="button"
            className="bg-teal-600 text-white hover:bg-teal-700"
            onClick={() => {
              onRestart()
              if (report.recommendedScenarioId) {
                router.push(`/play/${report.recommendedScenarioId}`)
              } else {
                router.push('/scenarios')
              }
            }}
          >
            挑戰下一情境
            <ArrowRight className="h-4 w-4" />
          </Button>
          <Button
            type="button"
            variant="ghost"
            className="text-slate-600 hover:bg-slate-100 hover:text-slate-800"
            onClick={() => {
              onRestart()
              router.push('/')
            }}
          >
            <Home className="h-4 w-4" />
            返回主選單
          </Button>
        </div>
      </div>
    </div>
  )
}
