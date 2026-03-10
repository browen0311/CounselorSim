import type { Scenario } from '@/types/scenario'
import type { ChatMessage } from '@/types/chat'
import type { HiddenValues } from '@/types/values'

/**
 * 建構評估用 prompt — Content-Filter-Safe 版本
 *
 * 設計原則：
 * 1. 不包含任何情境敏感描述（自傷、自殺、暴力的具體內容）
 * 2. 規則只保留 ID、條件類型、數值變化（不含描述文字）
 * 3. 角色資訊只保留最基本的代號與數值
 * 4. 依賴「一般行為評估標準」做主要判斷
 * 5. 情境特定規則用純數值邏輯表達
 *
 * 這樣做的原因：
 * Google Gemini 的 PROHIBITED_CONTENT 是語意級封鎖，
 * 即使用委婉語替換關鍵字也會被攔截。
 * 唯一的解法是讓 prompt 完全不包含敏感情境描述。
 */
export function buildEvaluationPrompt(
  scenario: Scenario,
  messages: ChatMessage[],
  hiddenValues: HiddenValues,
  coachMode: boolean
): string {
  // 只保留規則的 ID、條件標題和數值（不包含描述文字）
  const rulesCompact = scenario.responseRules
    .map((rule) => {
      const pos = JSON.stringify(rule.positiveResponse.valueDelta)
      const neg = JSON.stringify(rule.negativeResponse.valueDelta)
      return `${rule.id}（${rule.condition}）：正面 ${pos} ｜ 負面 ${neg}`
    })
    .join('\n')

  const deepDisclosureInfo = scenario.deepDisclosure
    ? `\n觸發 deep_disclosure：信任 ≥ ${scenario.deepDisclosure.trustThreshold} 且 開放 ≥ ${scenario.deepDisclosure.opennessThreshold}`
    : ''

  return `你是輔導晤談訓練系統的評估引擎。分析輔導老師最新的回應，判斷數值變化。

## 理論框架
本系統依據以下理論評估輔導品質：
- 個人中心取向（Rogers）：同理心、無條件正向關懷、真誠一致
- Carkhuff 同理回應層次（1969）：Level 1（忽略情緒）～ Level 5（引導覺察深層模式）
- Hill 三階段助人模式：探索（建立關係）→ 洞察（重新框架）→ 行動（目標設定）
請在 reasoning 中適時引用上述理論概念，例如「此回應達到 Carkhuff 第三層次的同理反映」或「符合 Hill 探索階段的開放式提問」。

## 個案
代號 ${scenario.id}，${scenario.character.name}（${scenario.character.grade}，${scenario.character.gender}）
防衛程度：${hiddenValues.trust <= 30 ? '高' : hiddenValues.trust <= 60 ? '中' : '低'}

## 數值
信任：${hiddenValues.trust}　開放：${hiddenValues.openness}　情緒：${hiddenValues.emotion}　危機：${hiddenValues.crisis}

## 情境規則
${rulesCompact}
${deepDisclosureInfo}

## 評估標準
加分：同理反映(信任+8,開放+5,情緒-5)、正常化(信任+5,開放+5,情緒-3)、尊重沉默(信任+5,開放+3,情緒-2)、具體化提問(信任+3,開放+5)、賦能(信任+5,開放+3,情緒-3)、保密說明(信任+8,開放+5,情緒-2)
扣分：過早追問(信任-5,開放-5,情緒+5)、說教(信任-5,開放-3,情緒+3)、評價貼標籤(信任-8,開放-8,情緒+5)、虛假保證(信任-5,開放-5,情緒+3)、打斷轉移(信任-5,開放-5,情緒+5)、忽略非語言(信任-3,開放-3,情緒+3)

## 行為分類
請根據老師最新一句話的輔導技巧分類：
empathy=同理反映, open_question=開放式提問, closed_question=封閉式提問,
reflection=摘要反映, normalization=正常化, silence_respect=尊重沉默,
encouragement=鼓勵賦能, psychoeducation=心理教育, lecturing=說教,
labeling=貼標籤, premature_advice=過早建議, topic_shift=轉移話題,
self_disclosure=自我揭露, boundary_setting=界線設定, other=其他

## 對話
${messages.map((m) => `${m.role === 'user' ? '老師' : '個案'}：${m.content}`).join('\n')}

## 回傳 JSON
{
  "valueDelta": { "trust": 數字, "openness": 數字, "emotion": 數字, "crisis": 數字 },
  "matchedRule": "規則ID 或 null",
  "reasoning": "1-2句評估理由",
  "triggerEvent": null 或 "deep_disclosure" 或 "safety_alert" 或 "ethics_warning",
  "actionTag": "empathy 或 open_question 或 closed_question 或 reflection 或 normalization 或 silence_respect 或 encouragement 或 psychoeducation 或 lecturing 或 labeling 或 premature_advice 或 topic_shift 或 self_disclosure 或 boundary_setting 或 other",
  "actionTagLabel": "對應的中文標籤"${coachMode ? ',\n  "coachHint": "2-3句教練提示"' : ''}
}

規則：值域 -15~+10、數值 0-100、情緒>85 → safety_alert、完全保密承諾 → ethics_warning。
reasoning 中須引用具體理論概念（Rogers/Carkhuff/Hill），不要只說「好」或「不好」。只回 JSON。`
}
