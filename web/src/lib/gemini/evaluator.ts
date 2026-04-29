import type { Scenario } from '@/types/scenario'
import type { ChatMessage, CounselingApproach } from '@/types/chat'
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
  coachMode: boolean,
  approach: CounselingApproach = 'integrative',
  guidedMode: boolean = false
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

  const approachSection = getApproachPromptSection(approach)

  return `你是輔導晤談訓練系統的評估引擎。分析輔導老師最新的回應，判斷數值變化。

## 理論框架
本系統依據以下理論評估輔導品質：
- 個人中心取向（Rogers）：同理心、無條件正向關懷、真誠一致
- Carkhuff 同理回應層次（1969）：Level 1（忽略情緒）～ Level 5（引導覺察深層模式）
- Hill 三階段助人模式：探索（建立關係）→ 洞察（重新框架）→ 行動（目標設定）
請在 reasoning 中適時引用上述理論概念，例如「此回應達到 Carkhuff 第三層次的同理反映」或「符合 Hill 探索階段的開放式提問」。
${approachSection}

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
  "actionTagLabel": "對應的中文標籤"${coachMode ? ',\n  "coachHint": "2-3句教練提示"' : ''}${guidedMode ? ',\n  "suggestedResponses": ["建議回應1", "建議回應2", "建議回應3"]' : ''}
}
${guidedMode ? '\n## 建議回應規則\nsuggestedResponses 須提供 3 個不同品質的回應選項（字數各 15-40 字）：\n- 第 1 個：優質回應（運用同理反映或適當技巧，預期加分）\n- 第 2 個：中等回應（基本回應但可更好，預期持平或小幅變化）\n- 第 3 個：不當回應（常見錯誤示範如說教或過早建議，預期扣分）\n隨機排列順序，不要按品質排序。每個選項要自然、口語化，像真正的輔導老師會說的話。\n' : ''}
規則：值域 -15~+10、數值 0-100、情緒>85 → safety_alert、完全保密承諾 → ethics_warning。
reasoning 中須引用具體理論概念（Rogers/Carkhuff/Hill），不要只說「好」或「不好」。只回 JSON。`
}

/**
 * 求助卡專用極簡 prompt — 只生成 suggestedResponses，避免跑完整評估流程
 *
 * 砍掉的部分：理論框架、responseRules 列表、評估標準、行為分類、coachHint 規則、
 * JSON schema 中所有非 suggestedResponses 欄位。輸入與輸出都大幅縮短，
 * 模型延遲預期從 ~8-12s 降到 ~3-5s。
 */
export function buildHelpCardPrompt(
  scenario: Scenario,
  messages: ChatMessage[],
  hiddenValues: HiddenValues,
  approach: CounselingApproach = 'integrative'
): string {
  const defenseLabel =
    hiddenValues.trust <= 30 ? '高' : hiddenValues.trust <= 60 ? '中' : '低'

  // 只保留最近 6 則對話，避免脈絡過長拖慢生成
  const recentMessages = messages.slice(-6)

  const approachHint = getHelpCardApproachHint(approach)

  return `你是輔導晤談教練，協助老師選擇下一句最合適的回應。

## 個案
${scenario.character.name}（${scenario.character.grade}，${scenario.character.gender}），目前防衛程度：${defenseLabel}

## 數值
信任：${hiddenValues.trust}　開放：${hiddenValues.openness}　情緒：${hiddenValues.emotion}　危機：${hiddenValues.crisis}
${approachHint}
## 最近對話
${recentMessages.map((m) => `${m.role === 'user' ? '老師' : '個案'}：${m.content}`).join('\n')}

## 任務
基於上述脈絡，生成 3 個不同品質的「老師下一句回應」（各 15-40 字，口語自然）：
- 一個「優質」回應（運用同理反映、適當提問或正常化等技巧，預期讓信任/開放上升）
- 一個「中等」回應（基本回應但可更好，預期持平或小幅變化）
- 一個「不當」回應（常見錯誤示範，例如說教、過早給建議、貼標籤、追問細節，預期扣分）
請隨機排列順序，不要按品質排序。每個選項要像真正的輔導老師會說的話。

## 回傳
只回 JSON，不要其他文字：
{ "suggestedResponses": ["回應A", "回應B", "回應C"] }`
}

function getHelpCardApproachHint(approach: CounselingApproach): string {
  switch (approach) {
    case 'person_centered':
      return '\n## 取向\n優先採用同理反映、無條件接納、尊重沉默'
    case 'sfbt':
      return '\n## 取向\n優先運用例外問句、量尺問句、奇蹟問句、肯定資源'
    case 'cbt':
      return '\n## 取向\n優先運用蘇格拉底式提問、自動化思考辨識、認知重構'
    case 'integrative':
    default:
      return ''
  }
}

function getApproachPromptSection(approach: CounselingApproach): string {
  switch (approach) {
    case 'person_centered':
      return `
## 本次練習取向：個人中心取向（Rogers）
評估時特別加權以下面向：
- 同理反映品質（Carkhuff 層次是否達到 Level 3+）
- 無條件正向關懷（是否不帶評價地接納個案）
- 真誠一致（是否以真實自我與個案互動）
- 尊重沉默與個案節奏
若老師展現上述技巧，額外加分（trust+3, openness+3）；若出現說教或過早建議，額外扣分（trust-3, openness-3）。`

    case 'sfbt':
      return `
## 本次練習取向：焦點解決短期治療（SFBT）
評估時特別加權以下面向：
- 例外問句（Exception Questions）：「有沒有哪次情況比較好？」
- 量尺問句（Scaling Questions）：「如果 1-10 分，現在你會給幾分？」
- 奇蹟問句（Miracle Questions）：「如果明天醒來問題解決了，你會先注意到什麼？」
- 讚美與賦能（Compliments）：肯定個案已有的資源和努力
若老師運用上述技巧，額外加分（trust+3, openness+3）；若過度聚焦問題而非解決方案，額外扣分（openness-3）。`

    case 'cbt':
      return `
## 本次練習取向：認知行為取向（CBT）
評估時特別加權以下面向：
- 蘇格拉底式提問（Socratic Questioning）：引導個案自行發現思考盲點
- 自動化思考辨識（Identifying Automatic Thoughts）：幫助個案覺察負面自動化想法
- 認知重構（Cognitive Restructuring）：協助個案用更平衡的觀點看待事件
- 行為實驗設計（Behavioral Experiments）：規劃小步驟的行為改變嘗試
若老師運用上述技巧，額外加分（trust+3, openness+3）；若忽略認知層面只做情緒支持，提示可加入認知探索。`

    case 'integrative':
    default:
      return ''
  }
}
