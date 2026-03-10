'use client'

import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import type { DimensionScore } from '@/types/feedback'

interface FeedbackDimensionsProps {
  dimensions: DimensionScore[]
}

function getScoreColor(score: number) {
  if (score >= 90) return '#10b981'
  if (score >= 70) return '#3b82f6'
  if (score >= 50) return '#f59e0b'
  return '#ef4444'
}

export function FeedbackDimensions({ dimensions }: FeedbackDimensionsProps) {
  const chartData = dimensions.map((dimension) => ({
    ...dimension,
    color: getScoreColor(dimension.score),
  }))

  return (
    <div className="space-y-4">
      <div className="h-[320px] w-full rounded-xl border border-slate-200 bg-white p-2">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={chartData}
            layout="vertical"
            margin={{ top: 8, right: 20, left: 20, bottom: 8 }}
          >
            <CartesianGrid horizontal={false} strokeDasharray="3 3" />
            <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 12 }} />
            <YAxis
              type="category"
              dataKey="name"
              width={120}
              tickLine={false}
              axisLine={false}
              tick={{ fontSize: 12 }}
            />
            <Tooltip />
            <Bar dataKey="score" radius={[0, 8, 8, 0]}>
              {chartData.map((item) => (
                <Cell key={item.id} fill={item.color} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="space-y-2">
        {chartData.map((item) => (
          <div key={item.id} className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2">
            <div className="flex items-center justify-between gap-2">
              <p className="text-sm font-semibold text-slate-800">{item.name}</p>
              <p className="text-sm font-bold" style={{ color: item.color }}>
                {item.score}
              </p>
            </div>
            <p className="mt-1 text-sm leading-relaxed text-slate-600">{item.comment}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
