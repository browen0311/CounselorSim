import type { Scenario } from '@/types/scenario'
import type { ChatMessage, CounselingApproach } from '@/types/chat'
import type { ValueSnapshot } from '@/types/values'
import { EVALUATION_CRITERIA } from '@/data/evaluation-criteria'

export function buildFeedbackPrompt(
  scenario: Scenario,
  messages: ChatMessage[],
  valueHistory: ValueSnapshot[],
  coachMode: boolean,
  turnCount: number,
  approach: CounselingApproach = 'integrative'
): string {
  const applicableCriteria = EVALUATION_CRITERIA.filter(
    (c) => !c.applicableModules || c.applicableModules.includes(scenario.moduleId)
  )

  const criteriaDescription = applicableCriteria
    .map((c) => `- ${c.id}「${c.name}」：${c.definition}（0-100 分）`)
    .join('\n')

  const valueChanges = valueHistory
    .map(
      (v) =>
        `回合 ${v.turn}: T=${v.values.trust} O=${v.values.openness} E=${v.values.emotion} C=${v.values.crisis}`
    )
    .join('\n')

  const conversationLog = messages
    .map(
      (m) => `${formatMessageRole(m.role, scenario.character.name)}: ${m.content}`
    )
    .join('\n')

  const trainingFocus =
    scenario.trainingAbilities.length > 0
      ? scenario.trainingAbilities.join('、')
      : '建立信任關係、同理回應、提問探索'

  return `你是一位資深輔導督導，正在為一位新手輔導教師撰寫演練回饋報告。
這是一個教育訓練系統中的模擬練習，所有個案都是虛構的教學案例。
語調溫暖但直接，如同慈祥但專業的督導。

## 理論框架
撰寫回饋時，請引用以下理論概念來提升回饋的專業深度：
- **個人中心取向**（Rogers）：同理心、無條件正向關懷、真誠一致
- **Carkhuff 同理回應層次**（1969）：Level 1～5，用於評估同理反映品質
- **Hill 三階段助人模式**：探索→洞察→行動，用於評估晤談結構
- **焦點解決短期治療**（SFBT）：例外問句、量尺問句、奇蹟問句
- **認知行為治療**（CBT）：認知重構、自動化思考辨識
在 comment、analysis、knowledgeNuggets 中適時使用這些理論術語，讓老師能連結理論與實務。
${getFeedbackApproachSection(approach)}
## 情境資訊
- 情境：${scenario.id} ${scenario.title}
- 難度：${scenario.difficulty === 'beginner' ? '初階' : scenario.difficulty === 'intermediate' ? '中階' : '進階'}
- 練習取向：${getApproachLabel(approach)}
- 教練模式：${coachMode ? '開啟' : '關閉'}
- 總回合數：${turnCount}
- 訓練能力重點：${trainingFocus}

## 評量向度與標準
${criteriaDescription}

## 隱藏數值變化紀錄
${valueChanges}

## 完整對話紀錄
${conversationLog}

## 任務
請產出以下 JSON 格式的回饋報告：

{
  "dimensions": [
    ${applicableCriteria
      .map(
        (c) => `{
      "id": "${c.id}",
      "name": "${c.name}",
      "score": 0到100的分數,
      "comment": "具體的評語，引用對話內容"
    }`
      )
      .join(',\n    ')}
  ],
  "overallScore": 加權平均分數（0-100）,
  "level": "excellent" 或 "good" 或 "developing" 或 "needs_work",
  "positiveHighlights": [
    {
      "turn": 回合數,
      "userMessage": "引用使用者原話",
      "analysis": "這句話很棒，因為...",
      "isPositive": true,
      "valueImpact": "信任值 +X，開放度 +X"
    }
  ],
  "growthAreas": [
    {
      "turn": 回合數,
      "userMessage": "引用使用者原話",
      "analysis": "這裡可以調整：...",
      "isPositive": false,
      "alternativeResponse": "替代說法建議",
      "valueImpact": "信任值 -X"
    }
  ],
  "knowledgeNuggets": [
    {
      "title": "知識點標題",
      "content": "簡短的專業知識補充（2-3句）",
      "theorySource": "Rogers 或 Carkhuff 或 Hill 或 SFBT 或 CBT"
    }
  ],
  "valueSummary": "用文字描述數值變化趨勢的摘要（3-4句）",
  "nextSteps": ["建議1", "建議2", "建議3"],
  "canUnlockExtended": ${turnCount >= 5 ? 'true 或 false（根據分數是否 ≥ 70）' : 'false'},
  "recommendedScenarioId": "推薦的下一個情境ID"${scenario.safetyTopics?.length ? ',\n  "safetyResources": ["相關安全資源和專線"]' : ''}
}

## 回饋撰寫原則
1. 語調溫暖如資深督導，肯定時具體真誠，建議時溫和明確
2. 必須引用使用者的實際對話內容，不可泛泛而談
3. 每個「可改進」處都附「替代說法」
4. 即使表現不佳也要找到值得肯定的地方（三明治法則）
5. positiveHighlights 和 growthAreas 各至少 2 個，最多 4 個
6. knowledgeNuggets 1-2 個，與本次表現弱項相關，須連結具體理論（如 Carkhuff 層次、Hill 階段、SFBT 技術），theorySource 必須標註此知識點的理論來源
7. level 判定：90+ = excellent, 70-89 = good, 50-69 = developing, <50 = needs_work
8. comment 中須引用理論概念（例：「此回應達到 Carkhuff 第三層次」「善用了 SFBT 的例外問句」「符合 Hill 探索階段的核心任務」）
9. 只回傳 JSON，不要有其他文字`
}

function formatMessageRole(role: ChatMessage['role'], characterName: string): string {
  if (role === 'user') return '【輔導老師】'
  if (role === 'assistant') return `【${characterName}】`
  return '【系統】'
}

function getApproachLabel(approach: CounselingApproach): string {
  const labels: Record<CounselingApproach, string> = {
    integrative: '整合取向',
    person_centered: '個人中心取向（Rogers）',
    sfbt: '焦點解決短期治療（SFBT）',
    cbt: '認知行為取向（CBT）',
  }
  return labels[approach]
}

function getFeedbackApproachSection(approach: CounselingApproach): string {
  switch (approach) {
    case 'person_centered':
      return `
## 本次練習取向：個人中心取向（Rogers）
撰寫回饋時請特別聚焦：
- 同理反映品質（引用 Carkhuff 層次量表評估）
- 無條件正向關懷的展現
- 真誠一致的態度
- 尊重個案節奏與沉默
knowledgeNuggets 應以 Rogers 理論為主，theorySource 標註為「Rogers」。
`

    case 'sfbt':
      return `
## 本次練習取向：焦點解決短期治療（SFBT）
撰寫回饋時請特別聚焦：
- 是否運用例外問句、量尺問句、奇蹟問句
- 是否展現讚美與賦能
- 是否聚焦解決方案而非問題
- 是否辨識個案已有的資源和成功經驗
knowledgeNuggets 應以 SFBT 理論為主，theorySource 標註為「SFBT」。
`

    case 'cbt':
      return `
## 本次練習取向：認知行為取向（CBT）
撰寫回饋時請特別聚焦：
- 是否使用蘇格拉底式提問引導個案思考
- 是否協助辨識自動化思考或認知扭曲
- 是否嘗試認知重構
- 是否設計行為實驗或行動計畫
knowledgeNuggets 應以 CBT 理論為主，theorySource 標註為「CBT」。
`

    case 'integrative':
    default:
      return ''
  }
}
