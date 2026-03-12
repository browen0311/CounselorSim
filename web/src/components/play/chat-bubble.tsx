'use client'

import { motion } from 'motion/react'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip'
import { cn } from '@/lib/utils'
import type { ActionTag } from '@/types/chat'
import { ACTION_TAG_INFO } from '@/data/action-tag-info'

interface ChatBubbleProps {
  role: 'user' | 'assistant'
  content: string
  characterName?: string
  moduleColor?: string
  isStreaming?: boolean
  actionTag?: ActionTag
  actionTagLabel?: string
}

function parseNonVerbal(text: string): React.ReactNode {
  const trimmed = text.trim()
  const pattern = /\*([^*]+)\*/g
  const dialogueParts: React.ReactNode[] = []
  const nonVerbalParts: React.ReactNode[] = []

  let lastIndex = 0
  let match: RegExpExecArray | null

  while ((match = pattern.exec(trimmed)) !== null) {
    if (match.index > lastIndex) {
      dialogueParts.push(
        <span key={`text-${lastIndex}`} className="whitespace-pre-wrap">
          {trimmed.slice(lastIndex, match.index).trim()}
        </span>
      )
    }

    nonVerbalParts.push(
      <span
        key={`nonverbal-${match.index}`}
        className="block rounded border-l-2 border-slate-300 bg-slate-50/50 px-3 py-1 text-sm italic text-slate-500"
      >
        {match[1]}
      </span>
    )

    lastIndex = match.index + match[0].length
  }

  if (lastIndex < trimmed.length) {
    dialogueParts.push(
      <span key={`text-end-${lastIndex}`} className="whitespace-pre-wrap">
        {trimmed.slice(lastIndex).trim()}
      </span>
    )
  }

  if (dialogueParts.length === 0 && nonVerbalParts.length === 0) {
    return <span>{trimmed}</span>
  }

  return (
    <>
      {dialogueParts.length > 0 && <div>{dialogueParts}</div>}
      {nonVerbalParts.length > 0 && (
        <div className="mt-2 space-y-1">{nonVerbalParts}</div>
      )}
    </>
  )
}

function TypingIndicator() {
  return (
    <div className="flex items-center gap-1.5 px-1 py-1" aria-label="個案正在輸入">
      {[0, 150, 300].map((delay) => (
        <span
          key={delay}
          className="h-1.5 w-1.5 rounded-full bg-slate-400 animate-bounce"
          style={{ animationDelay: `${delay}ms` }}
        />
      ))}
    </div>
  )
}

function getActionTagClassName(actionTag: ActionTag): string {
  const positiveTags = new Set<ActionTag>([
    'empathy',
    'open_question',
    'reflection',
    'normalization',
    'silence_respect',
    'encouragement',
  ])
  const negativeTags = new Set<ActionTag>([
    'lecturing',
    'labeling',
    'premature_advice',
    'topic_shift',
  ])

  if (positiveTags.has(actionTag)) return 'bg-teal-50 text-teal-700'
  if (negativeTags.has(actionTag)) return 'bg-amber-50 text-amber-700'
  return 'bg-slate-100 text-slate-600'
}

function ActionTagBadge({ actionTag, actionTagLabel }: { actionTag: ActionTag; actionTagLabel: string }) {
  const info = ACTION_TAG_INFO[actionTag]
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <span
          className={cn(
            'mt-2 inline-flex cursor-help items-center rounded-full px-2 py-0.5 text-xs font-medium transition-opacity hover:opacity-80',
            getActionTagClassName(actionTag)
          )}
        >
          {actionTagLabel}
        </span>
      </TooltipTrigger>
      <TooltipContent
        side="bottom"
        className="max-w-xs border border-slate-200 bg-white p-3 text-slate-800 shadow-lg"
      >
        <p className="text-sm font-semibold">{info.label}</p>
        <p className="mt-1 text-xs leading-relaxed text-slate-600">{info.description}</p>
        <p className="mt-1 text-xs italic text-slate-500">理論：{info.theory}</p>
        {info.example !== '—' && (
          <p className="mt-1 text-xs text-teal-700">範例：{info.example}</p>
        )}
      </TooltipContent>
    </Tooltip>
  )
}

export function ChatBubble({
  role,
  content,
  characterName = '個案',
  moduleColor = '#64748b',
  isStreaming = false,
  actionTag,
  actionTagLabel,
}: ChatBubbleProps) {
  const speakerLabel = role === 'user' ? '你' : characterName
  const contentLabel = isStreaming ? '正在輸入中' : content

  if (role === 'user') {
    return (
      <motion.div
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex justify-end"
      >
        <div
          className="max-w-[85%] rounded-2xl rounded-br-sm bg-teal-600 px-4 py-2 text-base leading-relaxed text-white shadow-sm sm:max-w-[75%]"
          aria-label={`${speakerLabel} 說：${contentLabel}`}
        >
          <p className="whitespace-pre-wrap">{content}</p>
          {actionTag && actionTagLabel && (
            <ActionTagBadge actionTag={actionTag} actionTagLabel={actionTagLabel} />
          )}
        </div>
      </motion.div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex items-start gap-3"
    >
      <Avatar size="sm" className="mt-1">
        <AvatarFallback
          className="text-white"
          style={{ backgroundColor: moduleColor }}
        >
          {characterName.slice(0, 1)}
        </AvatarFallback>
      </Avatar>
      <div
        className="max-w-[90%] rounded-2xl rounded-tl-sm border border-slate-200 bg-white px-4 py-2 text-base leading-relaxed text-slate-800 shadow-xs sm:max-w-[80%]"
        aria-label={`${speakerLabel} 說：${contentLabel}`}
      >
        <span className="block text-xs font-medium leading-tight text-slate-500">{characterName}</span>
        {isStreaming ? <TypingIndicator /> : parseNonVerbal(content)}
      </div>
    </motion.div>
  )
}
