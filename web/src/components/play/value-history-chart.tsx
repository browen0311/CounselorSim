'use client'

import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import type { ValueSnapshot } from '@/types/values'
import { VALUE_COLORS, VALUE_LABELS } from '@/types/values'

interface ValueHistoryChartProps {
  history: ValueSnapshot[]
}

export function ValueHistoryChart({ history }: ValueHistoryChartProps) {
  const chartData = history.map((snapshot) => ({
    turn: snapshot.turn,
    trust: snapshot.values.trust,
    openness: snapshot.values.openness,
    emotion: snapshot.values.emotion,
    crisis: snapshot.values.crisis,
  }))

  return (
    <div className="h-[320px] w-full rounded-xl border border-slate-200 bg-white p-2">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={chartData} margin={{ top: 8, right: 16, left: 4, bottom: 8 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="turn" allowDecimals={false} tick={{ fontSize: 12 }} />
          <YAxis domain={[0, 100]} tick={{ fontSize: 12 }} />
          <Tooltip labelFormatter={(value) => `回合 ${value}`} />
          <Legend />
          <Line
            type="monotone"
            dataKey="trust"
            name={VALUE_LABELS.trust}
            stroke={VALUE_COLORS.trust}
            strokeWidth={2}
            dot={false}
          />
          <Line
            type="monotone"
            dataKey="openness"
            name={VALUE_LABELS.openness}
            stroke={VALUE_COLORS.openness}
            strokeWidth={2}
            dot={false}
          />
          <Line
            type="monotone"
            dataKey="emotion"
            name={VALUE_LABELS.emotion}
            stroke={VALUE_COLORS.emotion}
            strokeWidth={2}
            dot={false}
          />
          <Line
            type="monotone"
            dataKey="crisis"
            name={VALUE_LABELS.crisis}
            stroke={VALUE_COLORS.crisis}
            strokeWidth={2}
            dot={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
