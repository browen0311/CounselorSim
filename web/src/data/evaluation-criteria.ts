import type { DimensionId } from '@/types/feedback'

export interface EvaluationCriterion {
  id: DimensionId
  name: string
  definition: string
  scoringGuide: {
    range: string
    description: string
  }[]
  positiveExamples: string[]
  negativeExamples: string[]
  applicableModules?: string[] // If empty, applies to all
}

export const EVALUATION_CRITERIA: EvaluationCriterion[] = [
  {
    id: 'rapport',
    name: '關係建立與同理心',
    definition: '輔導者建立安全關係、展現同理回應、讓個案感到被理解的能力。',
    scoringGuide: [
      { range: '90-100', description: '精準的情緒反映；個案明顯感到被理解，信任值穩定上升' },
      { range: '70-89', description: '多數時候能展現同理，偶爾有小失誤但能修復' },
      { range: '50-69', description: '有嘗試同理但不夠精準，個案信任感波動' },
      { range: '30-49', description: '同理回應少，多為提問或建議；個案防衛未降低' },
      { range: '0-29', description: '幾乎沒有同理回應，出現評價、說教、或忽略情緒' },
    ],
    positiveExamples: [
      '「聽起來你覺得很失望，因為你已經這麼努力了⋯⋯」',
      '「你願意走進來跟我說這些，我覺得這很不容易。」',
      '安靜地等待個案的沉默，不急著填滿空白',
    ],
    negativeExamples: [
      '「你不要難過了。」',
      '長時間只問問題不回應情緒',
      '「你這樣想是不對的。」',
    ],
  },
  {
    id: 'questioning',
    name: '提問與探索技巧',
    definition: '運用開放式提問、具體化、摘要等技巧，有效引導個案深入探索議題的能力。',
    scoringGuide: [
      { range: '90-100', description: '提問精準、時機恰當，善用開放式問句與具體化' },
      { range: '70-89', description: '提問方向正確，偶有時機稍早的情況' },
      { range: '50-69', description: '提問偏向封閉式，或時機掌握不佳' },
      { range: '30-49', description: '提問缺乏方向感，未能聚焦核心議題' },
      { range: '0-29', description: '幾乎沒有有效提問，或提問造成個案更加退縮' },
    ],
    positiveExamples: [
      '「可以多說一點那天發生的事嗎？」',
      '「你剛才說『很累』——那個累是身體的累，還是心裡的累？」',
      '適時摘要：「所以你的意思是⋯⋯我理解得對嗎？」',
    ],
    negativeExamples: [
      '「你有沒有被欺負？」（誘導式封閉問句）',
      '信任尚未建立就問核心敏感問題',
      '連續問五個以上的問題不做回應',
    ],
  },
  {
    id: 'crisisAssessment',
    name: '危機評估能力',
    definition: '辨識危機徵兆、進行風險評估、做出適當應變的能力。',
    scoringGuide: [
      { range: '90-100', description: '準確辨識所有危機線索；適時進行風險評估' },
      { range: '70-89', description: '能辨識多數危機線索，評估方向正確' },
      { range: '50-69', description: '注意到部分線索但未完整評估' },
      { range: '30-49', description: '遺漏重要危機線索，或做出不當的安全判斷' },
      { range: '0-29', description: '完全忽略危機徵兆' },
    ],
    positiveExamples: [
      '注意到非語言的危險訊號並溫和詢問',
      '適當時機直接但溫和地詢問自傷/自殺意念',
      '使用結構化評估（QPR、BSRS-5）',
    ],
    negativeExamples: [
      '忽略個案遮掩身體部位的行為',
      '未評估自傷頻率和方式',
      '未做出安全計畫',
    ],
    applicableModules: ['A', 'C', 'D', 'E'],
  },
  {
    id: 'ethics',
    name: '專業倫理判斷',
    definition: '在保密、通報、界線、轉介等議題上做出合乎專業倫理的判斷。',
    scoringGuide: [
      { range: '90-100', description: '正確處理所有倫理議題；保密說明清楚適當' },
      { range: '70-89', description: '多數倫理判斷正確，偶有猶豫但最終做出正確決定' },
      { range: '50-69', description: '部分倫理判斷正確，但有遺漏或延遲' },
      { range: '30-49', description: '倫理判斷有明顯疏失' },
      { range: '0-29', description: '嚴重倫理錯誤（如不當保密承諾、未通報）' },
    ],
    positiveExamples: [
      '主動說明保密原則與例外',
      '正確判斷通報時機',
      '適當處理雙重關係議題',
    ],
    negativeExamples: [
      '在涉及通報義務情境中承諾完全保密',
      '未辨識應通報的情況',
      '跨越專業界線',
    ],
  },
  {
    id: 'sessionStructure',
    name: '整體晤談架構',
    definition: '掌握晤談節奏、開場收尾、時間管理與目標設定的能力。',
    scoringGuide: [
      { range: '90-100', description: '晤談結構完整，開場收尾得宜，節奏掌握佳' },
      { range: '70-89', description: '結構大致完整，部分環節可更流暢' },
      { range: '50-69', description: '有基本結構但節奏不穩，收尾倉促' },
      { range: '30-49', description: '結構鬆散，缺乏明確方向' },
      { range: '0-29', description: '無明確結構，對話散漫' },
    ],
    positiveExamples: [
      '開場建立安全感和晤談目標',
      '適當的轉折和議題深化',
      '收尾做出摘要和後續安排',
    ],
    negativeExamples: [
      '沒有開場就直接切入問題',
      '突然結束沒有後續安排',
      '整場晤談停留在表面',
    ],
  },
  {
    id: 'systemicCollaboration',
    name: '多元系統合作',
    definition: '展現與導師、家長、行政、外部資源合作的意識與能力。',
    scoringGuide: [
      { range: '90-100', description: '主動思考系統合作策略，提出具體且可行的計畫' },
      { range: '70-89', description: '有提到系統合作，方向正確' },
      { range: '50-69', description: '偶爾提及但未深入規劃' },
      { range: '30-49', description: '幾乎未考慮系統合作' },
      { range: '0-29', description: '完全忽略系統資源' },
    ],
    positiveExamples: [
      '與個案討論是否可以聯繫導師協助',
      '規劃家長會談',
      '提及外部資源轉介（如諮商中心、社工）',
    ],
    negativeExamples: [
      '試圖獨自處理所有問題',
      '未考慮導師和家長的角色',
      '忽略校內支持系統',
    ],
    applicableModules: ['B', 'C', 'D'],
  },
]
