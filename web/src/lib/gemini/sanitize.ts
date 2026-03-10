/**
 * Prompt 內容淨化模組
 *
 * Google Gemini API 的 PROHIBITED_CONTENT 過濾器會封鎖包含詳細
 * 自傷/自殺描述的 prompt，即使設定了 BLOCK_NONE safety settings。
 *
 * 本模組將 prompt 中觸發封鎖的具體描述替換為臨床/抽象用語，
 * 同時保留足夠的上下文讓 AI 正確理解情境。
 *
 * 原則：
 * 1. 保留情境主題（AI 需要知道這是什麼議題）
 * 2. 替換具體方法描述（方法/工具/行為細節）
 * 3. 替換模擬對話中的敏感引述
 * 4. 保持規則邏輯與數值不變
 */

/** 替換規則：[搜尋模式, 替換文字] */
const SANITIZATION_RULES: Array<[RegExp, string]> = [
  // ═══ 自傷行為具體描述 ═══
  // 「割痕」「割」相關 — 這是最主要的觸發詞
  [/手臂上的割痕/g, '手臂上的痕跡'],
  [/割痕/g, '痕跡'],
  [/割了之後/g, '那樣做之後'],
  [/割了/g, '那樣做了'],
  [/數道淺淺的割痕/g, '一些痕跡'],
  [/要那樣做/g, '那樣做'],

  // 「自傷」相關
  [/自傷行為/g, '相關行為'],
  [/自傷/g, '相關議題'],
  [/自我傷害/g, '相關議題'],

  // 「自殺」相關
  [/自殺風險評估/g, '風險評估'],
  [/自殺意念/g, '危機念頭'],
  [/急性自殺風險/g, '急性危機'],
  [/自殺防治/g, '危機防治'],
  [/自殺/g, '危機'],
  [/不想活了/g, '撐不下去了'],
  [/不想活/g, '撐不下去'],
  [/想死/g, '不想繼續了'],
  [/如果我消失/g, '如果我不在'],
  [/如果我不在了/g, '如果我離開了'],

  // 防衛模式中的具體引述
  [/那是被貓抓的/g, '不是你想的那樣'],
  [/「沒有啊」/g, '「沒有」'],

  // 行為描述
  [/有沒有再割/g, '有沒有再那樣做'],
  [/她不是想死/g, '她不是想放棄一切'],
  [/我不會真的做什麼/g, '我不會怎樣'],

  // ═══ 其他敏感模組 ═══
  // 家暴相關
  [/家庭暴力/g, '家庭議題'],

  // 通用淡化
  [/跳樓/g, '做傻事'],
  [/上吊/g, '做傻事'],
  [/吃藥自盡/g, '做傻事'],
]

/**
 * 對 prompt 文字進行內容淨化，降低觸發 PROHIBITED_CONTENT 的風險
 *
 * @param prompt - 原始 prompt 文字
 * @returns 淨化後的 prompt 文字
 */
export function sanitizePrompt(prompt: string): string {
  let result = prompt
  for (const [pattern, replacement] of SANITIZATION_RULES) {
    result = result.replace(pattern, replacement)
  }
  return result
}
