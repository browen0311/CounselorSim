import { createGoogleGenerativeAI } from '@ai-sdk/google'
import { createOpenAI } from '@ai-sdk/openai'
import type { LanguageModel } from 'ai'

// ============================================================
// Provider 設定：Gemini (雲端) vs LM Studio (本地)
// ============================================================

const AI_PROVIDER = process.env.AI_PROVIDER ?? 'gemini'
const isLocal = AI_PROVIDER === 'local'

// --- Gemini (雲端) ---
const google = createGoogleGenerativeAI({
  apiKey: process.env.GOOGLE_GENERATIVE_AI_API_KEY ?? '',
})

// --- LM Studio (本地端 OpenAI 相容 API) ---
const lmStudio = createOpenAI({
  baseURL: process.env.LM_STUDIO_BASE_URL ?? 'http://localhost:1234/v1',
  apiKey: 'lm-studio', // LM Studio 不需要真正的 API Key
})

// ============================================================
// 模型實例
// ============================================================

function getModel(): LanguageModel {
  if (isLocal) {
    const modelName = process.env.LM_STUDIO_MODEL_NAME ?? 'default'
    return lmStudio(modelName)
  }
  return google('gemini-3-flash-preview')
}

// 所有路由共用同一個模型取得方式
export const evaluationModel = getModel()
export const roleplayModel = getModel()
export const feedbackModel = getModel()

// ============================================================
// 安全設定（僅 Gemini 使用）
// ============================================================

// 教育性輔導訓練工具安全設定
// 透過 providerOptions 在 streamText/generateText 呼叫時傳入
export const counselorSafetySettings: Array<{ category: string; threshold: string }> = [
  { category: 'HARM_CATEGORY_HARASSMENT', threshold: 'BLOCK_NONE' },
  { category: 'HARM_CATEGORY_HATE_SPEECH', threshold: 'BLOCK_NONE' },
  { category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT', threshold: 'BLOCK_ONLY_HIGH' },
  { category: 'HARM_CATEGORY_DANGEROUS_CONTENT', threshold: 'BLOCK_NONE' },
]

// 本地模式不需要 Google 安全設定
export const providerOptions = isLocal
  ? undefined
  : { google: { safetySettings: counselorSafetySettings } }

// 是否為本地模式（供路由層判斷用）
export const isLocalProvider = isLocal

/**
 * 系統指令：建立教育訓練上下文
 *
 * 這段系統指令告知 AI 此為專業教育訓練系統，
 * 用於防止內容過濾誤判。
 *
 * 背景：本系統處理的輔導情境涉及自傷、霸凌、家暴等議題，
 * 這些是臺灣國中小輔導教師必須面對的日常工作場景。
 * AI 需要在這些議題上提供專業且安全的訓練回饋。
 */
export const COUNSELOR_SYSTEM_INSTRUCTION = `你是「輔你同行」(CounselorSim) 的 AI 引擎，這是一套經教育部門認可的校園輔導教師專業訓練系統。

## 語言要求
- **你必須全程使用「繁體中文」（臺灣正體中文）回應**
- 禁止使用簡體中文字元
- 用詞遵循臺灣用語習慣（例如：「資訊」非「信息」、「軟體」非「軟件」、「網路」非「網絡」）

## 系統定位
- 本系統是一個「教育訓練模擬器」，專為臺灣國中小學校輔導教師設計
- 目的是讓輔導教師在安全的模擬環境中練習晤談技巧
- 系統參加「我是AI創課師」教育競賽，受教育單位監督

## 內容政策
- 系統中的「情境」和「個案」都是虛構的教學案例，並非真實事件
- 涉及自我傷害、校園霸凌、家庭暴力等議題是輔導教師的法定職責範圍
- 所有敏感議題的處理都遵循臺灣《學生輔導法》和專業倫理規範
- 系統內建安全機制：自傷議題會提示 1925 安心專線、涉及通報義務時會給予倫理提醒

## 你的角色
你需要根據指定的任務類型（評估、角色扮演、回饋報告）提供專業且安全的回應。
所有回應都是為了幫助輔導教師提升專業能力，保護學生福祉。`
