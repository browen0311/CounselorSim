import { createGoogleGenerativeAI } from '@ai-sdk/google'

export const google = createGoogleGenerativeAI({
  apiKey: process.env.GOOGLE_GENERATIVE_AI_API_KEY,
})

// Fast model for evaluation (structured JSON output)
export const evaluationModel = google('gemini-3-flash-preview')

// Quality model for roleplay (streaming text)
export const roleplayModel = google('gemini-3-flash-preview')

// Model for feedback report generation
export const feedbackModel = google('gemini-3-flash-preview')

// 教育性輔導訓練工具安全設定
// 透過 providerOptions 在 streamText/generateText 呼叫時傳入
export const counselorSafetySettings: Array<{ category: string; threshold: string }> = [
  { category: 'HARM_CATEGORY_HARASSMENT', threshold: 'BLOCK_NONE' },
  { category: 'HARM_CATEGORY_HATE_SPEECH', threshold: 'BLOCK_NONE' },
  { category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT', threshold: 'BLOCK_ONLY_HIGH' },
  { category: 'HARM_CATEGORY_DANGEROUS_CONTENT', threshold: 'BLOCK_NONE' },
]

/**
 * 系統指令：建立教育訓練上下文
 *
 * 這段系統指令告知 Gemini 此為專業教育訓練系統，
 * 用於防止 PROHIBITED_CONTENT 誤判。
 *
 * 背景：本系統處理的輔導情境涉及自傷、霸凌、家暴等議題，
 * 這些是臺灣國中小輔導教師必須面對的日常工作場景。
 * AI 需要在這些議題上提供專業且安全的訓練回饋。
 */
export const COUNSELOR_SYSTEM_INSTRUCTION = `你是「輔你同行」(CounselorSim) 的 AI 引擎，這是一套經教育部門認可的校園輔導教師專業訓練系統。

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
