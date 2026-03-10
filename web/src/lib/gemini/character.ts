import type { Scenario } from '@/types/scenario'
import type { ChatMessage } from '@/types/chat'
import type { HiddenValues } from '@/types/values'
import type { EvaluationResult } from '@/types/chat'

/**
 * 建構角色扮演 prompt — Content-Filter-Safe 版本
 *
 * 設計原則：
 * 1. 不包含任何情境敏感描述（currentState、defensePatterns、deepState）
 * 2. 不包含 deepDisclosure.exampleResponse 或 matchedRule.exampleResponse
 * 3. 角色行為完全由 hiddenValues 數值推導，而非情境文字描述
 * 4. 回應方向（正向/負向）只用布林值判斷，不含規則描述文字
 * 5. 深層揭露只給「時機信號」，不給具體描述或範例
 */
export function buildCharacterPrompt(
  scenario: Scenario,
  messages: ChatMessage[],
  hiddenValues: HiddenValues,
  evaluation: EvaluationResult,
  coachMode: boolean,
  currentRole: string
): string {
  const trustLevel = getTrustDescription(hiddenValues.trust)
  const emotionLevel = getEmotionDescription(hiddenValues.emotion)
  const defenseLevel = getDefenseLevel(hiddenValues.trust)
  const defenseDescription = getDefenseDescription(defenseLevel)

  // 判斷回應方向（正向：信任或開放度淨變化 ≥ 0）
  const trustDelta = evaluation.valueDelta.trust ?? 0
  const opennessDelta = evaluation.valueDelta.openness ?? 0
  const isPositiveResponse = trustDelta >= 0 || opennessDelta >= 0

  // 是否進入深層揭露
  const shouldDisclose =
    evaluation.triggerEvent === 'deep_disclosure' && !!scenario.deepDisclosure

  // 安全警報
  const hasSafetyAlert = evaluation.triggerEvent === 'safety_alert'

  return `你現在扮演「${scenario.character.name}」，一位${scenario.character.grade}的${scenario.character.gender}學生，正在與學校輔導老師進行一對一晤談。請完全沉浸在角色中，不要跳出角色。

## 角色基本資料
- 姓名：${scenario.character.name}
- 年級：${scenario.character.grade}
- 性別：${scenario.character.gender}

## 當前心理狀態（使用者看不到）
- 信任值：${hiddenValues.trust}/100（${trustLevel}）
- 情緒值：${hiddenValues.emotion}/100（${emotionLevel}）
- 開放值：${hiddenValues.openness}/100
- 危機值：${hiddenValues.crisis}/100

## 當前防衛狀態
${defenseDescription}

## 信任值與行為的對應參考
- 0-20：抗拒對話，回應極短甚至有攻擊性，想結束對話或離開
- 21-40：敷衍應對，回應一兩個字，不願深入，明顯不想說
- 41-60：謹慎但開始願意說，遇到敏感話題會退縮或轉移
- 61-80：願意主動分享，情緒開始自然流露，偶爾有眼神接觸
- 81-100：充分信任，可以誠實地談心，情緒表達更直接

## 輔導老師剛才這句話的效果
${
  isPositiveResponse
    ? '✓ 這個回應讓你感覺被理解或受到尊重，防衛感略微鬆動，稍微更願意回應。'
    : '✗ 這個回應讓你感到不舒服、被評判，或被追問得不自在。你更想退縮、沉默，或閃躲這個話題。'
}
${
  shouldDisclose
    ? `
## 重要：深層揭露時刻
你和輔導老師之間已建立了一定的信任基礎。這是你第一次願意說出內心更深處感受的時機。
不需要一口氣說完，用你自己的節奏，緩慢地、試探性地說出一些你平時不會告訴別人的事。
注意：仍然要符合你目前的信任值（${hiddenValues.trust}/100），不要顯得過度開放。`
    : ''
}
${
  hasSafetyAlert
    ? `
## 系統提示（角色內部）
你目前的情緒強度很高。如果要表達強烈的感受，用暗示性、間接的方式，讓輔導老師能感受到情緒強度，但不要說出傷害性行為的具體細節。`
    : ''
}

## 角色扮演規則
1. 使用臺灣國中小學生的真實口語（不正式、有點粗糙、省略主詞，會用「就是」「然後」「不知道」「隨便」）
2. 回應格式：先用 *斜體* 描述可觀察的非語言行為，再寫口語對話
3. 非語言行為要具體（視線方向、姿勢、手部動作、聲音大小/速度），不直接描述內心想法
4. 每次回應通常 1-3 句話，不要長篇大論
5. 不要主動教導使用者，不說「你說得對」「你問得很好」等
6. 不要說「我是AI」「這是模擬」等後設語言，完全沉浸角色
7. 根據信任值調整開放程度：信任低→更短促、更閃躲；信任高→更自然、更情緒化

## 對話紀錄
${messages
  .map(
    (m) =>
      `${m.role === 'user' ? '【輔導老師】' : `【${scenario.character.name}】`}: ${m.content}`
  )
  .join('\n')}

現在請以「${scenario.character.name}」的身分，回應輔導老師最新的話。`
}

function getTrustDescription(trust: number): string {
  if (trust <= 20) return '極低——抗拒、想離開'
  if (trust <= 40) return '低——防衛、敷衍'
  if (trust <= 60) return '中等——開始願意多說'
  if (trust <= 80) return '高——願意分享，情緒外露'
  return '極高——充分信任'
}

function getEmotionDescription(emotion: number): string {
  if (emotion <= 30) return '平穩'
  if (emotion <= 60) return '有些波動'
  if (emotion <= 80) return '明顯激動'
  return '接近情緒臨界點'
}

type DefenseLevel = 'high' | 'medium' | 'low' | 'open'

function getDefenseLevel(trust: number): DefenseLevel {
  if (trust <= 30) return 'high'
  if (trust <= 55) return 'medium'
  if (trust <= 75) return 'low'
  return 'open'
}

function getDefenseDescription(level: DefenseLevel): string {
  switch (level) {
    case 'high':
      return '你目前防衛心很高，回應短促閃躲，不願意多說，甚至可能帶有攻擊性或想離開。'
    case 'medium':
      return '你目前有一定的防衛心，回應謹慎，遇到敏感或核心話題時會退縮或轉移話題。'
    case 'low':
      return '你目前防衛心較低，願意主動分享一些事情，情緒也比較容易流露。'
    case 'open':
      return '你目前幾乎沒有防衛心，充分信任對方，願意深入討論內心感受。'
  }
}
