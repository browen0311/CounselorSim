import { NextRequest, NextResponse } from 'next/server'
import { streamText } from 'ai'
import { z } from 'zod'
import { roleplayModel, providerOptions, COUNSELOR_SYSTEM_INSTRUCTION } from '@/lib/gemini/client'
import { buildCharacterPrompt } from '@/lib/gemini/character'
import { toCheckedTextStream } from '@/lib/gemini/checked-stream'
import { sanitizePrompt } from '@/lib/gemini/sanitize'
import { getScenario } from '@/data/scenarios'
import { enforceRateLimit, enforceTrialLimit, MAX_MESSAGE_CHARS, MAX_MESSAGES } from '@/lib/access'
import type { ChatMessage, EvaluationResult } from '@/types/chat'
import type { HiddenValues } from '@/types/values'

export const runtime = 'nodejs'
export const maxDuration = 60

const requestSchema = z.object({
  scenarioId: z.string(),
  messages: z.array(
    z.object({
      id: z.string(),
      role: z.enum(['user', 'assistant', 'system']),
      content: z.string().max(MAX_MESSAGE_CHARS),
      timestamp: z.number(),
      turn: z.number().optional(),
    })
  ).max(MAX_MESSAGES),
  hiddenValues: z.object({
    trust: z.number(),
    openness: z.number(),
    emotion: z.number(),
    crisis: z.number(),
  }),
  evaluation: z.object({
    valueDelta: z.object({
      trust: z.number(),
      openness: z.number(),
      emotion: z.number(),
      crisis: z.number(),
    }),
    matchedRule: z.string().nullable(),
    reasoning: z.string().max(MAX_MESSAGE_CHARS),
    triggerEvent: z.string().nullable(),
    coachHint: z.string().optional(),
  }),
  coachMode: z.boolean(),
  currentRole: z.string().default('default'),
  approach: z.enum(['integrative', 'person_centered', 'sfbt', 'cbt']).default('integrative'),
})

export async function POST(request: NextRequest) {
  const rateLimited = enforceRateLimit(request)
  if (rateLimited) return rateLimited

  try {
    const body = await request.json()
    const parsed = requestSchema.parse(body)

    const scenario = await getScenario(parsed.scenarioId)
    if (!scenario) {
      return NextResponse.json(
        { error: 'NOT_FOUND', message: `情境 ${parsed.scenarioId} 不存在` },
        { status: 404 }
      )
    }

    const trialLimited = await enforceTrialLimit(request, 'chat')
    if (trialLimited) return trialLimited

    const rawPrompt = buildCharacterPrompt(
      scenario,
      parsed.messages as ChatMessage[],
      parsed.hiddenValues as HiddenValues,
      parsed.evaluation as EvaluationResult,
      parsed.coachMode,
      parsed.currentRole
    )
    const prompt = sanitizePrompt(rawPrompt)

    const result = streamText({
      model: roleplayModel,
      system: COUNSELOR_SYSTEM_INSTRUCTION,
      prompt,
      temperature: 0.8,
      providerOptions,
      // 錯誤由下方 catch 統一記錄與回應
      onError: () => {},
    })

    let stream: ReadableStream<Uint8Array>
    try {
      stream = await toCheckedTextStream(result.fullStream)
    } catch (genError) {
      const detail = genError instanceof Error ? genError.message : String(genError)
      console.error('Chat streamText error:', detail)
      return NextResponse.json(
        { error: 'AI_GENERATION_FAILED', message: '個案回應生成失敗' },
        { status: 502 }
      )
    }

    return new Response(stream, {
      headers: { 'Content-Type': 'text/plain; charset=utf-8' },
    })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'VALIDATION_FAILED', message: '請求參數格式錯誤', detail: error.issues },
        { status: 400 }
      )
    }
    const detail = error instanceof Error ? error.message : String(error)
    console.error('Chat error:', detail)
    return NextResponse.json(
      { error: 'INTERNAL_ERROR', message: '對話生成失敗' },
      { status: 500 }
    )
  }
}
