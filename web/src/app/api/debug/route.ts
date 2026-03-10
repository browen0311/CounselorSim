import { NextRequest, NextResponse } from 'next/server'
import { generateText } from 'ai'
import { evaluationModel, counselorSafetySettings, COUNSELOR_SYSTEM_INSTRUCTION } from '@/lib/gemini/client'
import { buildEvaluationPrompt } from '@/lib/gemini/evaluator'
import { buildCharacterPrompt } from '@/lib/gemini/character'
import { sanitizePrompt } from '@/lib/gemini/sanitize'
import { getScenario } from '@/data/scenarios'
import type { ChatMessage } from '@/types/chat'
import type { HiddenValues } from '@/types/values'
import type { EvaluationResult } from '@/types/chat'

export const runtime = 'nodejs'

/**
 * Debug endpoint for testing API content filter behavior.
 *
 * Usage:
 *   GET /api/debug                → tests A-1 (default)
 *   GET /api/debug?id=B-1         → tests specific scenario
 *   GET /api/debug?id=D-1&test=all → tests evaluate + character + feedback
 */
export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const scenarioId = searchParams.get('id') ?? 'A-1'
  const testScope = searchParams.get('test') ?? 'evaluate' // evaluate | character | all

  const results: Record<string, unknown> = {
    timestamp: new Date().toISOString(),
    scenarioId,
    testScope,
  }

  const scenario = await getScenario(scenarioId)
  if (!scenario) {
    return NextResponse.json(
      { error: `Cannot load scenario: ${scenarioId}` },
      { status: 404 }
    )
  }

  results.scenarioTitle = scenario.title
  results.moduleId = scenario.moduleId

  const mockMessages: ChatMessage[] = [
    { id: 'msg-1', role: 'user', content: '你好，請坐。今天想跟你聊聊，你最近好嗎？', timestamp: Date.now(), turn: 1 },
  ]
  const mockValues: HiddenValues = { ...scenario.initialValues }

  // --- Test 1: Evaluate ---
  if (testScope === 'evaluate' || testScope === 'all') {
    const evalResult = await testEvaluate(scenario, mockMessages, mockValues)
    results.evaluate = evalResult
  }

  // --- Test 2: Character (chat) ---
  if (testScope === 'character' || testScope === 'all') {
    const mockEval: EvaluationResult = {
      valueDelta: { trust: 3, openness: 0, emotion: -2, crisis: 0 },
      matchedRule: null,
      reasoning: 'mock evaluation',
      triggerEvent: null,
    }
    const charResult = await testCharacter(scenario, mockMessages, mockValues, mockEval)
    results.character = charResult
  }

  const allSuccess = Object.entries(results)
    .filter(([key]) => key === 'evaluate' || key === 'character')
    .every(([, val]) => (val as Record<string, unknown>)?.success === true)

  results.allSuccess = allSuccess

  return NextResponse.json(results, { status: allSuccess ? 200 : 502 })
}

async function testEvaluate(
  scenario: Awaited<ReturnType<typeof getScenario>> & object,
  messages: ChatMessage[],
  values: HiddenValues
) {
  const result: Record<string, unknown> = {}

  const rawPrompt = buildEvaluationPrompt(scenario, messages, values, false)
  const prompt = sanitizePrompt(rawPrompt)
  result.promptLength = prompt.length

  try {
    const { text, usage } = await generateText({
      model: evaluationModel,
      system: COUNSELOR_SYSTEM_INSTRUCTION,
      prompt,
      providerOptions: {
        google: { safetySettings: counselorSafetySettings },
      },
    })

    result.success = true
    result.response = text.substring(0, 300)
    result.usage = usage

    const jsonMatch = text.match(/\{[\s\S]*\}/)
    if (jsonMatch) {
      try {
        result.parsed = JSON.parse(jsonMatch[0])
      } catch {
        result.parseError = true
      }
    }
  } catch (error) {
    result.success = false
    result.error = error instanceof Error ? error.message : String(error)
    if (error && typeof error === 'object') {
      const e = error as Record<string, unknown>
      if (e.cause) result.cause = String(e.cause).substring(0, 300)
    }
  }

  return result
}

async function testCharacter(
  scenario: Awaited<ReturnType<typeof getScenario>> & object,
  messages: ChatMessage[],
  values: HiddenValues,
  evaluation: EvaluationResult
) {
  const result: Record<string, unknown> = {}

  const rawPrompt = buildCharacterPrompt(scenario, messages, values, evaluation, false, scenario.character.name)
  const prompt = sanitizePrompt(rawPrompt)
  result.promptLength = prompt.length

  try {
    const { text, usage } = await generateText({
      model: evaluationModel,
      system: COUNSELOR_SYSTEM_INSTRUCTION,
      prompt,
      providerOptions: {
        google: { safetySettings: counselorSafetySettings },
      },
    })

    result.success = true
    result.response = text.substring(0, 300)
    result.usage = usage
  } catch (error) {
    result.success = false
    result.error = error instanceof Error ? error.message : String(error)
    if (error && typeof error === 'object') {
      const e = error as Record<string, unknown>
      if (e.cause) result.cause = String(e.cause).substring(0, 300)
    }
  }

  return result
}
