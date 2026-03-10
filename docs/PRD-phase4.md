# PRD — Phase 4：日常情境擴充 + 系統穩定 + 競賽上線

> 版本：v1.0 | 日期：2026-03-03
> 截止日期：2026-03-18 17:00
> 剩餘天數：**15 天**

---

## 一、Phase 4 目標

| 優先級 | 目標 | 完成標準 |
|--------|------|---------|
| P0 | API 全模組可用 | A-F 所有情境都能完成 evaluate → chat → feedback 不報錯 |
| P0 | Module F 上線 | 6 個日常行為情境可正常遊玩 |
| P0 | 競賽材料就緒 | 簡報 + Demo 影片 + 教師回饋 + 線上網址 |
| P1 | 系統穩定性 | Rate limiting、錯誤恢復、輸入限制 |
| P2 | 體驗優化 | 借鑑外部專案的評估改進 |

---

## 二、系統架構變更

### 2.1 新增 Module F

**模組定義**

```typescript
// data/modules.ts 新增
{
  id: 'F',
  name: '日常行為與生活適應',
  description: '面對學習動機低落、手機依賴、不服管教等日常議題，練習理解行為背後的需求。',
  icon: '🅵',
  color: '#ec4899',  // pink-500
  scenarios: ['F-1', 'F-2', 'F-3'],
}
```

**型別變更**

```typescript
// types/scenario.ts
export type ModuleId = 'A' | 'B' | 'C' | 'D' | 'E' | 'F'
```

**資料結構**

```
web/src/data/scenarios/
├── scenarios-a.ts   // 既有（6 情境）
├── scenarios-b.ts   // 既有（6 情境）
├── scenarios-c.ts   // 既有（6 情境）
├── scenarios-d.ts   // 既有（6 情境）
├── scenarios-e.ts   // 既有（6 情境）
├── scenarios-f.ts   // 新增（6 情境）← Gemini 產出
└── index.ts         // 更新：引入 SCENARIOS_F
```

**設計色**

| 模組 | 色碼 | Tailwind |
|------|------|----------|
| A 情緒危機 | #ef4444 | bg-red-500 |
| B 霸凌排擠 | #f97316 | bg-orange-500 |
| C 家庭議題 | #22c55e | bg-green-500 |
| D 拒學適應 | #0ea5e9 | bg-sky-500 |
| E 性別議題 | #a855f7 | bg-purple-500 |
| **F 日常行為** | **#ec4899** | **bg-pink-500** |

### 2.2 評量標準適用範圍更新

```typescript
// data/evaluation-criteria.ts 調整 applicableModules
crisisAssessment: applicableModules: ['A', 'C', 'D', 'E']  // F 不需要
systemicCollaboration: applicableModules: ['B', 'C', 'D', 'F']  // F 加入（導師/家長合作）
```

---

## 三、Content Filter 策略

### 3.1 問題回顧

Google Gemini 的 `PROHIBITED_CONTENT` 是**語意級封鎖**，對涉及自傷、自殺的詳細描述會直接拒絕回應。keyword 替換無效。

### 3.2 已修復

| 檔案 | 策略 | 狀態 |
|------|------|------|
| `evaluator.ts` | 完全重寫：移除所有情境描述，只保留規則 ID + 數值 delta | ✅ 測試通過 |
| `character.ts` | 完全重寫：移除 personality/currentState/defensePatterns/deepDisclosure 描述，改用數值驅動行為 | ✅ 已寫好待測 |

### 3.3 待修復

| 檔案 | 風險內容 | 策略 |
|------|---------|------|
| `feedback.ts` | `scenario.coreChallenges` 含「自傷行為」「自殺意念」；`EVALUATION_CRITERIA` 含「自傷/自殺意念」examples | 用 `trainingAbilities` 替代 `coreChallenges`；criteria 只保留定義+評分標準，移除 examples |

### 3.4 策略決策：分級處理（待 Gemini 測試結果）

等 Gemini 跑完 B-1/C-1/D-1/E-1 的 debug 測試後：

- **情境 A**：已確認需要 safe prompt → 使用重寫版
- **情境 B-E**：視測試結果決定
  - 若全部通過 → 可以保留完整 prompt（角色更豐富）
  - 若部分被擋 → 對被擋的模組也套用 safe prompt
- **情境 F**：全新內容，從設計階段就確保安全 → 不需要 safe prompt

### 3.5 可選開關設計（如果需要分級處理）

```typescript
// lib/gemini/character.ts
export function buildCharacterPrompt(scenario, ...) {
  // 若情境有 safetyTopics 且包含高風險關鍵字 → 使用 safe 版本
  const useSafeMode = scenario.safetyTopics?.some(t =>
    ['自我傷害', '自殺風險評估', '急性自殺風險'].includes(t)
  ) ?? false

  if (useSafeMode) {
    return buildSafeCharacterPrompt(scenario, ...)
  }
  return buildFullCharacterPrompt(scenario, ...)
}
```

---

## 四、借鑑外部專案的改進項目

> 來源：16 個外部專案 + 2 篇論文的分析

### 4.1 P1 — 行為動作標籤（借鑑 ConsistentMIClientSimulator）

**現狀**：evaluator 回傳 `matchedRule` ID，但不分類行為類型
**改進**：在 evaluation 結果中加入 `actionTag`

```typescript
// types/chat.ts 擴充 EvaluationResult
export interface EvaluationResult {
  valueDelta: Partial<HiddenValues>
  matchedRule: string | null
  reasoning: string
  triggerEvent: TriggerEvent | null
  coachHint?: string
  actionTag?: CounselorAction  // 新增
}

// 輔導師行為分類
export type CounselorAction =
  | 'empathy'           // 同理反映
  | 'open_question'     // 開放式提問
  | 'closed_question'   // 封閉式提問
  | 'reflection'        // 摘要反映
  | 'normalization'     // 正常化
  | 'psychoeducation'   // 心理教育
  | 'silence'           // 尊重沉默
  | 'boundary'          // 界線設定
  | 'safety_check'      // 安全評估
  | 'lecturing'         // 說教（負面）
  | 'judging'           // 評價（負面）
  | 'premature_advice'  // 過早給建議（負面）
  | 'topic_change'      // 轉移話題（負面）
  | 'other'
```

**用途**：
1. Feedback 報告可顯示「技術使用分布圖」（你用了 40% 同理、30% 提問⋯⋯）
2. 教練提示可更精準（「你剛才用了說教，試試同理反映」）
3. 競賽簡報的亮點功能

**工作量**：~2 小時（改 evaluator prompt + types + feedback 呈現）

### 4.2 P2 — 安全性獨立評分（借鑑 CPsyCoun）

**現狀**：安全相關判斷混在 `crisisAssessment` 和 `ethics` 維度裡
**改進**：在有 `safetyTopics` 的情境，額外顯示獨立的安全處理評分

```typescript
// types/feedback.ts 擴充
export interface FeedbackReport {
  // 既有...
  safetyScore?: {           // 新增，僅有 safetyTopics 時存在
    score: number           // 0-100
    comment: string
    criticalMoments: string[]  // 關鍵安全處理時刻
  }
}
```

**工作量**：~1.5 小時（改 feedback prompt + feedback-view 呈現）

### 4.3 P2 — 個案狀態轉換視覺化（借鑑 ConsistentMIClientSimulator）

**現狀**：數值變化用折線圖呈現，但看不出個案「心理狀態的質變」
**改進**：在折線圖上標示狀態轉換里程碑

```
信任值折線圖上的標記：
  ─────●─────────●──────────●───
       ↑          ↑           ↑
    「開始放下防衛」 「首次情緒流露」 「深層揭露」
```

**工作量**：~1 小時（在 value-history-chart 上加 ReferenceLine 標記）

### 4.4 P3 — Receptivity（接受度）維度（借鑑 ConsistentMIClientSimulator）

**分析後決定暫不實作**。原因：
- 需要改 HiddenValues、initialValues、所有 30+ 情境的 responseRules
- Trust 和 Openness 的組合已經能表達類似概念
- 投入產出比不划算，留給賽後版本

---

## 五、競賽交付清單與時程

### 5.1 必交項目（3/18 17:00 前）

| 項目 | 負責 | 預估工時 | 依賴 |
|------|------|---------|------|
| 線上報名表 | 人工 | 30min | — |
| 系統線上網址 | Claude (Vercel 部署) | 2h | API 全通 |
| 簡報 PPT/PDF | 人工 + Claude 大綱 | 4h | 系統完成 |
| Demo 影片 3-5 min | 人工 | 2h | 部署完成 |
| 教師回饋 300 字 | 人工 | 1h | 部署完成 |
| 參賽切結書 | 人工 | 15min | — |

### 5.2 建議時程

```
Week 1 (3/3 - 3/9)：功能完成
├── Day 1-2: Module F 情境資料（Gemini）+ 架構整合（Claude）
├── Day 3-4: Content filter 全面測試 + feedback.ts 修復
├── Day 5-6: 行為動作標籤功能 + Codex UI 測試修復
└── Day 7: 全模組端對端驗收

Week 2 (3/10 - 3/14)：穩定 + 部署
├── Day 8-9: Vercel 部署 + Rate Limiting + 環境設定
├── Day 10: 教師試用 + 收集回饋
├── Day 11-12: Bug 修復 + 體驗微調
└── Day 13: 部署凍結

Week 3 (3/15 - 3/18)：競賽準備
├── Day 14: 簡報製作
├── Day 15: Demo 影片錄製
└── Day 16 (3/18): 最終提交
```

---

## 六、任務依賴圖

```
Gemini G6 (content filter test)
    │
    ├──→ Claude: 決定分級策略（safe mode 開關 vs 全面 safe）
    │
Gemini G7 (scenarios-f.ts)
    │
    ├──→ Claude: 架構整合（ModuleId, modules.ts, index.ts）
    │       │
    │       └──→ Gemini G8 (guide 頁面更新)
    │
    └──→ Codex C12 (端對端測試 with F-1)

Claude: feedback.ts 修復
    │
    └──→ Codex C12 (feedback 測試)

Claude: actionTag 功能
    │
    ├──→ evaluator.ts prompt 調整
    ├──→ types/chat.ts 型別擴充
    └──→ Codex: feedback-view 技術分布圖

Vercel 部署
    │
    ├── 依賴：全模組端對端通過
    └── 依賴：Rate limiting 完成
```

---

## 七、Agent 任務分配總表

### Claude（架構 / PM / 整合）

| ID | 任務 | 優先級 | 依賴 | 預估 |
|----|------|--------|------|------|
| I12 | 架構整合：ModuleId + modules.ts + index.ts | P0 | G7 完成 | 30min |
| I13 | feedback.ts content-filter-safe 改寫 | P0 | — | 1h |
| I14 | 分級策略決定（safe mode 開關） | P0 | G6 結果 | 30min |
| I15 | evaluator.ts 加入 actionTag | P1 | — | 1.5h |
| I16 | Vercel 部署 + env 配置 | P0 | 端對端通過 | 2h |
| I17 | API Rate Limiting | P1 | — | 1h |
| I18 | 簡報大綱（舊 GPT → 新 Web App） | P0 | 系統完成 | 2h |
| I19 | 更新 COORDINATION.md + 任務文件 | P1 | 各任務完成 | 30min |

### Gemini（內容 + 展示頁面）

| ID | 任務 | 優先級 | 依賴 | 預估 |
|----|------|--------|------|------|
| G6 | API 內容過濾測試（B/C/D/E） | P0 | debug route 已更新 | 30min |
| G7 | 新增 scenarios-f.ts（6 情境） | P0 | — | 3h |
| G8 | /guide 頁面加入 Module F | P1 | I12 完成 | 30min |
| G9 | /scenarios 頁面確認 F 模組顯示 | P1 | I12 + G7 | 15min |

### Codex（互動頁面）

| ID | 任務 | 優先級 | 依賴 | 預估 |
|----|------|--------|------|------|
| C12 | 端對端流程煙霧測試（D-1） | P0 | — | 1h |
| C13 | Chat 輸入字數限制 + 計數器 | P1 | — | 30min |
| C14 | Feedback 行為動作分布圖 | P1 | I15 完成 | 1.5h |
| C15 | Feedback 報告列印/匯出 | P2 | — | 2h |

---

## 八、風險與緩解

| 風險 | 影響 | 機率 | 緩解方案 |
|------|------|------|---------|
| B/C/E 模組也被內容過濾 | 可用情境數量銳減 | 中 | safe prompt 已有模板，套用即可 |
| Module F 情境品質不夠 | 角色扮演不自然 | 低 | Claude review + 迭代修正 |
| Vercel 部署 Gemini API 逾時 | feedback 生成失敗 | 中 | maxDuration: 60s + 重試機制已有 |
| Gemini API 配額用盡 | 無法使用 | 低 | Rate limiting + 錯誤提示 |
| 教師試用回饋不佳 | 影響競賽評分 | 中 | 提前準備試用指南，引導正面體驗 |

---

## 九、競賽亮點包裝建議

基於外部專案分析，我們的系統有以下**獨特賣點**（可在簡報中強調）：

1. **五+一模組全覆蓋**：從極端危機（自傷、自殺）到日常行為（手機成癮、不服管教），是目前唯一涵蓋全光譜的訓練系統
2. **隱藏數值即時驅動**：不像傳統劇本式模擬，我們的個案反應由 4 個隱藏值即時運算（類似遊戲 AI）
3. **逐回合 AI 評估**：每一句話都有專業評估，不只是最後打個總分
4. **行為動作標籤**（if 做了 I15）：自動分類輔導技術使用，視覺化呈現技術分布
5. **教練模式**：新手可開啟即時提示，有經驗者可關閉挑戰自己
6. **延伸情境系統**：基礎情境得分 ≥70 解鎖延伸故事，增加重複遊玩動機

vs 外部專案的差異化：
- CPsyCoun/EmoLLM → 是模型訓練框架，不是給教師用的產品
- ConsistentMI → 只做動機式晤談，我們做全類型
- SoulChat → 是直接給求助者的聊天機器人，不是訓練系統
- **我們是唯一的「教師訓練產品」而非「研究框架」或「求助者聊天機器人」**
