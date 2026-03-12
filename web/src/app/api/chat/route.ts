import { NextRequest, NextResponse } from 'next/server'
import { streamText } from 'ai'
import { z } from 'zod'
import { roleplayModel, counselorSafetySettings, COUNSELOR_SYSTEM_INSTRUCTION } from '@/lib/gemini/client'
import { buildCharacterPrompt } from '@/lib/gemini/character'
import { sanitizePrompt } from '@/lib/gemini/sanitize'
import { getScenario } from '@/data/scenarios'
import { checkRateLimit } from '@/lib/rate-limit'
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
      content: z.string(),
      timestamp: z.number(),
      turn: z.number().optional(),
    })
  ),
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
    reasoning: z.string(),
    triggerEvent: z.string().nullable(),
    coachHint: z.string().optional(),
  }),
  coachMode: z.boolean(),
  currentRole: z.string().default('default'),
  approach: z.enum(['integrative', 'person_centered', 'sfbt', 'cbt']).default('integrative'),
})

export async function POST(request: NextRequest) {
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'unknown'
  const rl = checkRateLimit(ip)
  if (!rl.allowed) {
    return NextResponse.json(
      { error: 'RATE_LIMITED', message: '請求過於頻繁，請稍後再試' },
      { status: 429, headers: { 'Retry-After': String(Math.ceil((rl.resetAt - Date.now()) / 1000)) } }
    )
  }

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
      providerOptions: {
        google: { safetySettings: counselorSafetySettings },
      },
    })

    return result.toTextStreamResponse()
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
