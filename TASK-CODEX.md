# Codex 任務：C15 + C16

> C14 已完成 ✅ — 以下是新任務。讀完後依序執行。

---

## 任務 C15：ActionTag — 輔導行為分類標籤

### 背景

借鑑外部研究專案 ConsistentMIClientSimulator 的做法：為每一輪輔導老師的發言自動分類行為標籤（如「同理反映」「開放式提問」「說教」等），讓使用者在對話中即時看到自己用了什麼技巧，回饋頁面也能統計分佈。

### 需要讀取的檔案

1. `web/src/types/chat.ts` — EvaluationResult 型別（要加欄位）
2. `web/src/lib/gemini/evaluator.ts` — 評估 prompt（要加 actionTag 輸出）
3. `web/src/app/api/evaluate/route.ts` — API route（要提取 actionTag）
4. `web/src/components/play/chat-bubble.tsx` — 聊天氣泡（要顯示標籤）
5. `web/src/components/play/chat-view.tsx` — 聊天主頁面（傳遞資料）
6. `web/src/stores/session-store.ts` — session state（看 evaluations 怎麼存）

### 步驟

#### 1. 定義 ActionTag 型別（`web/src/types/chat.ts`）

在檔案中新增：

```typescript
/** 輔導行為分類標籤 */
export type ActionTag =
  | 'empathy'           // 同理反映
  | 'open_question'     // 開放式提問
  | 'closed_question'   // 封閉式提問
  | 'reflection'        // 摘要反映
  | 'normalization'     // 正常化
  | 'silence_respect'   // 尊重沉默
  | 'encouragement'     // 鼓勵賦能
  | 'psychoeducation'   // 心理教育
  | 'lecturing'         // 說教
  | 'labeling'          // 貼標籤
  | 'premature_advice'  // 過早建議
  | 'topic_shift'       // 轉移話題
  | 'self_disclosure'   // 自我揭露
  | 'boundary_setting'  // 界線設定
  | 'other'             // 其他
```

在 `EvaluationResult` 中新增：

```typescript
export interface EvaluationResult {
  valueDelta: ValueDelta
  matchedRule: string | null
  reasoning: string
  triggerEvent: TriggerEvent | null
  coachHint?: string
  actionTag?: ActionTag        // ← 新增
  actionTagLabel?: string      // ← 新增：中文標籤（如「同理反映」）
}
```

#### 2. 修改評估 prompt（`web/src/lib/gemini/evaluator.ts`）

在 JSON 輸出格式中新增 `actionTag` 和 `actionTagLabel`：

```typescript
// 在回傳 JSON 區塊中加入：
"actionTag": "empathy 或 open_question 或 ... 等分類",
"actionTagLabel": "對應的中文標籤"
```

具體做法：在現有的 `buildEvaluationPrompt` 回傳字串中，`## 回傳 JSON` 區塊加上這兩個欄位。

同時在 prompt 中補充一段簡短說明：

```
## 行為分類
請根據老師最新一句話的輔導技巧分類：
empathy=同理反映, open_question=開放式提問, closed_question=封閉式提問,
reflection=摘要反映, normalization=正常化, silence_respect=尊重沉默,
encouragement=鼓勵賦能, psychoeducation=心理教育, lecturing=說教,
labeling=貼標籤, premature_advice=過早建議, topic_shift=轉移話題,
self_disclosure=自我揭露, boundary_setting=界線設定, other=其他
```

#### 3. 修改 API route（`web/src/app/api/evaluate/route.ts`）

在 result 物件中提取新欄位：

```typescript
const result = {
  // ... existing fields ...
  actionTag: toOptionalString(evaluation.actionTag),
  actionTagLabel: toOptionalString(evaluation.actionTagLabel),
}
```

`toOptionalString` 函數已存在於該檔案中。

#### 4. 在聊天氣泡顯示標籤（`web/src/components/play/chat-bubble.tsx`）

在使用者訊息（`role === 'user'`）的氣泡上顯示 actionTag 小標籤：

```tsx
// Props 新增
interface ChatBubbleProps {
  // ... existing ...
  actionTag?: string
  actionTagLabel?: string
}

// 在使用者氣泡的右上角或底部顯示小 Badge：
{actionTag && actionTagLabel && (
  <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-teal-50 text-teal-700 mt-1">
    {actionTagLabel}
  </span>
)}
```

顏色邏輯（可選的加分項）：
- 正向技巧（empathy, open_question, reflection, normalization, silence_respect, encouragement）→ `bg-teal-50 text-teal-700`
- 中性（psychoeducation, closed_question, self_disclosure, boundary_setting, other）→ `bg-slate-100 text-slate-600`
- 負向（lecturing, labeling, premature_advice, topic_shift）→ `bg-amber-50 text-amber-700`

#### 5. 傳遞資料到 ChatBubble

查看 `chat-view.tsx` 中渲染使用者訊息的地方，把對應 turn 的 `evaluation.actionTag` 和 `evaluation.actionTagLabel` 傳入 `ChatBubble`。

evaluations 陣列和 messages 的對應關係：evaluations[i] 對應第 i+1 輪使用者訊息。需要看 `session-store.ts` 確認實際的對應方式。

### 驗證

```bash
cd web && npx tsc --noEmit && npm run build
```

---

## 任務 C16：Chat 使用體驗優化

### 需要讀取

1. `web/src/components/play/chat-view.tsx`
2. `web/src/components/play/chat-input.tsx`
3. `web/src/components/play/play-container.tsx`
4. `web/src/stores/session-store.ts`

### 改動項目

#### 16a. 回合進度指示器

在聊天區域頂部（或 chat-input 上方）顯示目前回合進度：

```tsx
<div className="flex items-center justify-between px-4 py-2 bg-slate-50 border-b border-slate-200 text-sm text-slate-500">
  <span>回合 {currentTurn} / {maxTurns}</span>
  <div className="w-32 h-1.5 bg-slate-200 rounded-full overflow-hidden">
    <div
      className="h-full bg-teal-500 rounded-full transition-all duration-300"
      style={{ width: `${(currentTurn / maxTurns) * 100}%` }}
    />
  </div>
</div>
```

當剩餘 ≤ 3 回合時，文字變為 `text-amber-600`，進度條變 `bg-amber-500`。

#### 16b. AI 思考中指示器

當等待 AI 回應時（isStreaming 或 isLoading 狀態），在對話底部顯示：

```tsx
{isWaiting && (
  <div className="flex items-center gap-2 px-4 py-3 text-slate-400">
    <div className="flex gap-1">
      <span className="w-2 h-2 bg-slate-300 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
      <span className="w-2 h-2 bg-slate-300 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
      <span className="w-2 h-2 bg-slate-300 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
    </div>
    <span className="text-sm">{characterName} 正在思考...</span>
  </div>
)}
```

#### 16c. 結束確認對話框

當使用者點擊「結束對話」按鈕時，顯示確認對話框：

```tsx
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog'

// 確認框內容：
<Dialog>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>確定要結束這次晤談嗎？</DialogTitle>
      <DialogDescription>
        結束後將產生回饋報告，你可以查看這次練習的評估結果。
        {currentTurn < 5 && (
          <span className="block mt-2 text-amber-600">
            提醒：目前僅進行了 {currentTurn} 回合，回饋報告的參考價值可能有限。
          </span>
        )}
      </DialogDescription>
    </DialogHeader>
    <DialogFooter>
      <Button variant="outline" onClick={closeDialog}>繼續對話</Button>
      <Button onClick={endSession}>結束並查看回饋</Button>
    </DialogFooter>
  </DialogContent>
</Dialog>
```

如果 `Dialog` 元件尚未安裝，用簡單的 overlay div 實作也可以。

### 驗證

```bash
cd web && npx tsc --noEmit && npm run build
```

---

## 注意事項

- C15 需要改 `types/chat.ts`（共用檔案），這次特別授權 Codex 修改
- 所有 UI 文字使用繁體中文
- TypeScript 嚴格模式，禁止 `any`
- 如果 C15 和 C16 有衝突（都改 chat-view.tsx），請合併處理
- 優先順序：C15 > C16a > C16b > C16c
- 如果時間有限，C15 + C16a 完成就很好

---

## 執行結果

完成狀態：✅ C15 完成、✅ C16 完成（C14 依指示跳過）

### C15 — ActionTag 輔導行為分類標籤

已完成項目：
1. `web/src/types/chat.ts`
   - 新增 `ActionTag` union type。
   - 在 `EvaluationResult` 新增：
     - `actionTag?: ActionTag`
     - `actionTagLabel?: string`

2. `web/src/lib/gemini/evaluator.ts`
   - 在 prompt 新增 `## 行為分類` 說明（14 類 + other）。
   - 在 `## 回傳 JSON` 加入：
     - `"actionTag": "..."`
     - `"actionTagLabel": "..."`

3. `web/src/app/api/evaluate/route.ts`
   - 回傳結果加入：
     - `actionTag: toActionTag(evaluation.actionTag)`
     - `actionTagLabel: toOptionalString(evaluation.actionTagLabel)`
   - 新增 `ACTION_TAG_SET` 與 `toActionTag()`，只接受合法 tag。

4. `web/src/components/play/chat-bubble.tsx`
   - Props 新增 `actionTag`、`actionTagLabel`。
   - 在使用者訊息氣泡顯示分類 Badge。
   - 依標籤類型套用顏色：
     - 正向：teal
     - 中性：slate
     - 負向：amber

5. `web/src/components/play/chat-view.tsx`
   - 依使用者訊息 `turn` 對應 `evaluations[turn - 1]`。
   - 將 `actionTag` / `actionTagLabel` 傳入 `ChatBubble`。

---

### C16 — Chat 使用體驗優化

已完成項目：
1. 16a 回合進度指示器（`web/src/components/play/chat-view.tsx`）
   - 在聊天卡片上方新增進度條：
     - `回合 currentTurn / maxTurns`
     - 進度條寬度依比例顯示
   - 剩餘回合 `<= 3` 時改用 `amber` 提醒色。

2. 16b AI 思考中指示器（`web/src/components/play/chat-view.tsx`）
   - `isStreaming` 時在對話底部顯示三點 bounce + `${characterName} 正在思考...`。

3. 16c 結束確認對話框優化（`web/src/components/play/chat-view.tsx`）
   - 文案更新為「確定要結束這次晤談嗎？」。
   - 內文更新為結束後會產生回饋報告。
   - 當回合 `< 5` 顯示 amber 提醒文字。
   - 按鈕更新為「繼續對話」與「結束並查看回饋」。

---

### 驗證結果

- `cd web && npx tsc --noEmit`：✅ 通過
- `cd web && npm run build`：✅ 通過

