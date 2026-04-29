import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { generateText } from 'ai'
import { evaluationModel, providerOptions, COUNSELOR_SYSTEM_INSTRUCTION } from '@/lib/gemini/client'
import { buildEvaluationPrompt, buildHelpCardPrompt } from '@/lib/gemini/evaluator'
import { sanitizePrompt } from '@/lib/gemini/sanitize'
import { getScenario } from '@/data/scenarios'
import { checkRateLimit } from '@/lib/rate-limit'
import type { ActionTag, ChatMessage } from '@/types/chat'
import type { HiddenValues } from '@/types/values'

export const runtime = 'nodejs'
export const maxDuration = 60

const messageSchema = z.object({
  id: z.string(),
  role: z.enum(['user', 'assistant', 'system']),
  content: z.string(),
  timestamp: z.number(),
  turn: z.number().optional(),
})

const requestSchema = z.object({
  scenarioId: z.string(),
  messages: z.array(messageSchema),
  hiddenValues: z.object({
    trust: z.number(),
    openness: z.number(),
    emotion: z.number(),
    crisis: z.number(),
  }),
  coachMode: z.boolean(),
  guidedMode: z.boolean().default(false),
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

    // 求助卡走極簡 prompt：輸入/輸出都大幅縮短，延遲降到 ~3-5s
    const rawPrompt = parsed.guidedMode
      ? buildHelpCardPrompt(
          scenario,
          parsed.messages as ChatMessage[],
          parsed.hiddenValues as HiddenValues,
          parsed.approach
        )
      : buildEvaluationPrompt(
          scenario,
          parsed.messages as ChatMessage[],
          parsed.hiddenValues as HiddenValues,
          parsed.coachMode,
          parsed.approach,
          parsed.guidedMode
        )
    const prompt = sanitizePrompt(rawPrompt)

    let text: string
    try {
      const { text: resultText } = await generateText({
        model: evaluationModel,
        system: COUNSELOR_SYSTEM_INSTRUCTION,
        prompt: prompt,
        providerOptions,
      })
      text = resultText
    } catch (genError) {
      const detail = genError instanceof Error ? genError.message : String(genError)
      console.error('Evaluation generateText error:', detail)
      return NextResponse.json(
        { error: 'AI_GENERATION_FAILED', message: '評估生成失敗', detail },
        { status: 502 }
      )
    }

    const jsonMatch = text.match(/\{[\s\S]*\}/)
    if (!jsonMatch) {
      console.error('No JSON found in evaluation response. Raw text:', text.substring(0, 500))
      return NextResponse.json(
        { error: 'PARSE_FAILED', message: '無法解析評估回應' },
        { status: 502 }
      )
    }

    let evaluation: Record<string, unknown>
    try {
      evaluation = JSON.parse(jsonMatch[0])
    } catch {
      console.error('JSON parse failed:', jsonMatch[0].substring(0, 500))
      return NextResponse.json(
        { error: 'PARSE_FAILED', message: '評估回應格式錯誤' },
        { status: 502 }
      )
    }

    const valueDelta = asRecord(evaluation.valueDelta)

    const result = {
      valueDelta: {
        trust: clamp(toNumber(valueDelta.trust), -15, 10),
        openness: clamp(toNumber(valueDelta.openness), -15, 10),
        emotion: clamp(toNumber(valueDelta.emotion), -15, 15),
        crisis: clamp(toNumber(valueDelta.crisis), -15, 15),
      },
      matchedRule: toNullableString(evaluation.matchedRule),
      reasoning: toStringValue(evaluation.reasoning),
      triggerEvent: toNullableString(evaluation.triggerEvent),
      coachHint: toOptionalString(evaluation.coachHint),
      actionTag: toActionTag(evaluation.actionTag),
      actionTagLabel: toOptionalString(evaluation.actionTagLabel),
      suggestedResponses: toOptionalStringArray(evaluation.suggestedResponses),
    }

    return NextResponse.json(result)
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'VALIDATION_FAILED', message: '請求參數格式錯誤', detail: error.issues },
        { status: 400 }
      )
    }
    const detail = error instanceof Error ? error.message : String(error)
    console.error('Evaluation error:', detail)
    return NextResponse.json(
      { error: 'INTERNAL_ERROR', message: '評估過程發生錯誤' },
      { status: 500 }
    )
  }
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value))
}

function asRecord(value: unknown): Record<string, unknown> {
  return typeof value === 'object' && value !== null ? (value as Record<string, unknown>) : {}
}

function toNumber(value: unknown, fallback = 0): number {
  return typeof value === 'number' && Number.isFinite(value) ? value : fallback
}

function toStringValue(value: unknown, fallback = ''): string {
  return typeof value === 'string' ? value : fallback
}

function toNullableString(value: unknown): string | null {
  return typeof value === 'string' ? value : null
}

function toOptionalString(value: unknown): string | undefined {
  return typeof value === 'string' ? value : undefined
}

function toOptionalStringArray(value: unknown): string[] | undefined {
  if (!Array.isArray(value)) return undefined
  const strings = value.filter((v): v is string => typeof v === 'string' && v.trim().length > 0)
  return strings.length > 0 ? strings : undefined
}

const ACTION_TAG_SET: ReadonlySet<ActionTag> = new Set<ActionTag>([
  'empathy',
  'open_question',
  'closed_question',
  'reflection',
  'normalization',
  'silence_respect',
  'encouragement',
  'psychoeducation',
  'lecturing',
  'labeling',
  'premature_advice',
  'topic_shift',
  'self_disclosure',
  'boundary_setting',
  'other',
])

function toActionTag(value: unknown): ActionTag | undefined {
  if (typeof value !== 'string') return undefined
  return ACTION_TAG_SET.has(value as ActionTag) ? (value as ActionTag) : undefined
}
