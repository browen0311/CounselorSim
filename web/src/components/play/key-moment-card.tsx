import type { KeyMoment } from '@/types/feedback'
import { cn } from '@/lib/utils'

interface KeyMomentCardProps {
  moment: KeyMoment
}

export function KeyMomentCard({ moment }: KeyMomentCardProps) {
  return (
    <article
      className={cn(
        'rounded-xl border border-slate-200 bg-white p-4 shadow-xs',
        moment.isPositive ? 'border-l-4 border-l-green-500' : 'border-l-4 border-l-amber-500'
      )}
    >
      <p className="text-xs font-medium tracking-wide text-slate-500">第 {moment.turn} 回合</p>

      <blockquote className="mt-2 rounded-md bg-slate-50 px-3 py-2 text-sm leading-relaxed text-slate-700">
        「{moment.userMessage}」
      </blockquote>

      <p className="mt-2 text-sm leading-relaxed text-slate-700">{moment.analysis}</p>

      {moment.valueImpact && (
        <p className="mt-2 text-xs text-slate-500">數值影響：{moment.valueImpact}</p>
      )}

      {!moment.isPositive && moment.alternativeResponse && (
        <div className="mt-3 rounded-md bg-teal-50 p-3">
          <p className="text-xs font-semibold text-teal-700">替代說法</p>
          <p className="mt-1 text-sm leading-relaxed text-teal-900">
            「{moment.alternativeResponse}」
          </p>
        </div>
      )}
    </article>
  )
}
