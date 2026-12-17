'use client'

import { useState } from 'react'
import { ArrowUp } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { cn } from '@/lib/utils'

const MAX_CHARS = 200

interface ChatInputProps {
  /** 回傳 false 代表送出失敗，輸入內容會放回輸入框 */
  onSend: (content: string) => Promise<boolean>
  disabled?: boolean
  placeholder?: string
  extraButton?: React.ReactNode
}

export function ChatInput({
  onSend,
  disabled = false,
  placeholder = '輸入你的回應...',
  extraButton,
}: ChatInputProps) {
  const [content, setContent] = useState('')
  const charCount = content.length
  const isOverLimit = charCount > MAX_CHARS

  const handleSend = async () => {
    const trimmed = content.trim()
    if (!trimmed || disabled || isOverLimit) return
    setContent('')
    const sent = await onSend(trimmed)
    if (!sent) setContent(trimmed)
  }

  return (
    <div className="flex items-end gap-2">
      <div className="flex-1">
        <Textarea
          value={content}
          onChange={(event) => setContent(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === 'Enter' && !event.shiftKey) {
              event.preventDefault()
              void handleSend()
            }
          }}
          placeholder={disabled ? '等待回應中...' : placeholder}
          disabled={disabled}
          rows={3}
          className="min-h-[84px] resize-none border-slate-200 focus-visible:ring-teal-500/30"
          aria-label="輸入你的回應"
        />
        <p
          className={cn(
            'mt-1 text-right text-xs',
            isOverLimit ? 'text-red-500' : 'text-slate-400'
          )}
        >
          {charCount}/{MAX_CHARS}
        </p>
      </div>
      {extraButton}
      <Button
        type="button"
        size="icon"
        className="h-10 w-10 shrink-0 rounded-full bg-teal-600 text-white hover:bg-teal-700"
        onClick={() => void handleSend()}
        disabled={disabled || content.trim().length === 0 || isOverLimit}
        aria-label="送出訊息"
      >
        <ArrowUp className="h-4 w-4" />
      </Button>
    </div>
  )
}
