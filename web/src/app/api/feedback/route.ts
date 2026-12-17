import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { generateText } from 'ai'
import { feedbackModel, providerOptions, COUNSELOR_SYSTEM_INSTRUCTION } from '@/lib/gemini/client'
import { buildFeedbackPrompt } from '@/lib/gemini/feedback'
import { sanitizePrompt } from '@/lib/gemini/sanitize'
import { getScenario } from '@/data/scenarios'
import { enforceRateLimit, enforceTrialLimit, MAX_MESSAGE_CHARS, MAX_MESSAGES } from '@/lib/access'
import type { ChatMessage } from '@/types/chat'
import type { ValueSnapshot } from '@/types/values'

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
  valueHistory: z.array(
    z.object({
      turn: z.number(),
      values: z.object({
        trust: z.number(),
        openness: z.number(),
        emotion: z.number(),
        crisis: z.number(),
      }),
      reasoning: z.string().max(MAX_MESSAGE_CHARS).optional(),
      matchedRule: z.string().max(MAX_MESSAGE_CHARS).optional(),
    })
  ).max(MAX_MESSAGES),
  coachMode: z.boolean(),
  turnCount: z.number(),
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

    const trialLimited = await enforceTrialLimit(request, 'feedback')
    if (trialLimited) return trialLimited

    const rawPrompt = buildFeedbackPrompt(
      scenario,
      parsed.messages as ChatMessage[],
      parsed.valueHistory as ValueSnapshot[],
      parsed.coachMode,
      parsed.turnCount,
      parsed.approach
    )
    const prompt = sanitizePrompt(rawPrompt)

    let text: string
    try {
      const { text: resultText } = await generateText({
        model: feedbackModel,
        system: COUNSELOR_SYSTEM_INSTRUCTION,
        prompt: prompt,
        providerOptions,
      })
      text = resultText
    } catch (genError) {
      const detail = genError instanceof Error ? genError.message : String(genError)
      console.error('Feedback generateText error:', detail)
      return NextResponse.json(
        { error: 'AI_GENERATION_FAILED', message: '回饋報告生成失敗', detail },
        { status: 502 }
      )
    }

    const jsonMatch = text.match(/\{[\s\S]*\}/)
    if (!jsonMatch) {
      console.error('No JSON found in feedback response. Raw text:', text.substring(0, 500))
      return NextResponse.json(
        { error: 'PARSE_FAILED', message: '無法解析回饋報告回應' },
        { status: 502 }
      )
    }

    let feedback: Record<string, unknown>
    try {
      feedback = JSON.parse(jsonMatch[0])
    } catch {
      console.error('JSON parse failed:', jsonMatch[0].substring(0, 500))
      return NextResponse.json(
        { error: 'PARSE_FAILED', message: '回饋報告格式錯誤' },
        { status: 502 }
      )
    }

    const report = {
      sessionId: `session-${Date.now()}`,
      scenarioId: parsed.scenarioId,
      scenarioTitle: scenario.title,
      difficulty:
        scenario.difficulty === 'beginner'
          ? '初階'
          : scenario.difficulty === 'intermediate'
            ? '中階'
            : '進階',
      coachMode: parsed.coachMode,
      approach: parsed.approach,
      turnCount: parsed.turnCount,
      date: new Date().toISOString().split('T')[0],
      ...feedback,
      valueHistory: parsed.valueHistory,
    }

    return NextResponse.json(report)
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'VALIDATION_FAILED', message: '請求參數格式錯誤', detail: error.issues },
        { status: 400 }
      )
    }
    const detail = error instanceof Error ? error.message : String(error)
    console.error('Feedback error:', detail)
    return NextResponse.json(
      { error: 'INTERNAL_ERROR', message: '回饋報告生成過程發生錯誤' },
      { status: 500 }
    )
  }
}
