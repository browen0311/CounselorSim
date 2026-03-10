'use client'

import { motion } from 'motion/react'

interface CoachHintProps {
  hint: string
}

export function CoachHint({ hint }: CoachHintProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="rounded-xl border-2 border-amber-200 bg-amber-50 p-4 shadow-sm"
    >
      <p className="font-semibold text-amber-700">🎯 教練提示</p>
      <p className="mt-1 whitespace-pre-wrap text-sm leading-relaxed text-amber-900">
        {hint}
      </p>
    </motion.div>
  )
}
