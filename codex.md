# Codex — 前端工程師 B（互動頁面）

> **必讀**：開發前請先閱讀 `COORDINATION.md` 了解完整架構與 API 合約。
> **設計規範**：所有視覺實作遵循 `design-system.md` 和 `brand-voice-spec.md`。

---

## 你的角色

你是「輔你同行 CounselorSim」Web App 的前端工程師，負責**核心互動頁面**的開發。
你的工作範圍是：統一演練頁（包含 Briefing、Chat 對話、Feedback 回饋報告三個階段），以及相關的 UI 元件。

## 技術環境

- **Framework**: Next.js 16 (App Router) — 頁面放在 `web/src/app/` 下
- **UI**: shadcn/ui + TailwindCSS v4 — 已安裝的基礎元件在 `web/src/components/ui/`
- **State**: Zustand — stores 在 `web/src/stores/`
- **AI SDK**: Vercel AI SDK + Google Gemini — API routes 已完成
- **TypeScript**: 嚴格模式，所有 props 需要定義 interface，禁止 `any`
- **工作目錄**: 所有程式碼在 `web/` 資料夾下操作

---

## 任務 C1-C3：統一演練頁 `/play/[id]`

### 整體架構

這是一個 **單一頁面，三個階段** 的設計。使用 `session-store.ts` 的 `SessionStatus` 管理階段切換：

```
briefing → active → generating_feedback → ended
```

### 檔案建立
```
web/src/app/play/[id]/page.tsx             # 主頁面（路由 + 資料載入）
web/src/components/play/play-container.tsx  # Client Component 容器（管理階段切換）
web/src/components/play/briefing-view.tsx   # Briefing 階段
web/src/components/play/chat-view.tsx       # Chat 互動階段
web/src/components/play/feedback-view.tsx   # Feedback 報告階段
web/src/components/play/chat-bubble.tsx     # 聊天氣泡
web/src/components/play/chat-input.tsx      # 輸入框
web/src/components/play/coach-hint.tsx      # 教練提示區塊
web/src/components/play/value-dashboard.tsx # 隱藏數值儀表板
web/src/components/play/feedback-dimensions.tsx  # 評量雷達圖/條形圖
web/src/components/play/key-moment-card.tsx      # 關鍵時刻卡片
web/src/components/play/value-history-chart.tsx  # 數值變化折線圖
```

---

### C1：主頁面 + Briefing 階段

#### `app/play/[id]/page.tsx`（Server Component）
```tsx
// 此為 Server Component，負責載入情境資料後傳給 Client Component
import { getScenario } from '@/data/scenarios'
import { notFound } from 'next/navigation'
import { PlayContainer } from '@/components/play/play-container'

export default async function PlayPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const scenario = await getScenario(id)
  if (!scenario) notFound()
  return <PlayContainer scenario={scenario} />
}
```

#### `components/play/play-container.tsx`（Client Component）
```tsx
'use client'
// 根據 session status 切換顯示的 view
// status === null || 'briefing' → <BriefingView />
// status === 'active' || 'paused' → <ChatView />
// status === 'generating_feedback' || 'ended' → <FeedbackView />
```

#### `components/play/briefing-view.tsx`

**佈局**：
```
┌──────────────────────────────────────────┐
│           📋 情境簡報                      │
│  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━  │
│  【個案】小恩 (國中七年級女生)               │
│  【轉介來源】體育老師轉介...                 │
│  【已知資訊】                              │
│    • 小恩平時安靜，成績中等...               │
│    • 割痕看起來較淺...                      │
│  【地點】輔導室                             │
│  【核心挑戰】                              │
│    • 關係建立：如何讓防衛的個案感到安全        │
│  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━  │
│  [場景描述文字，斜體，有氛圍感]               │
│                                          │
│  ┌─────────────┐  ┌──────────────┐       │
│  │ 🎯 教練模式  │  │  ON/OFF      │       │
│  └─────────────┘  └──────────────┘       │
│                                          │
│  ┌──────────────────────────────────┐    │
│  │     [開始演練]  (Primary Button)   │    │
│  └──────────────────────────────────┘    │
│  [返回情境列表]  (Ghost Link)              │
└──────────────────────────────────────────┘
```

**資料來源**：直接從 props 中的 `scenario.briefing` 取得

**行為**：
- 教練模式 Switch 預設 ON
- 點擊「開始演練」呼叫 `startSession(scenario.id, scenario.initialValues, scenario.difficulty, coachMode)`
- 點擊「返回」導向 `/scenarios`

---

### C2：Chat 互動階段

#### `components/play/chat-view.tsx`

**佈局**：
```
┌────────────────────────────────────────────┐
│ [← 情境: A-1 手臂上的割痕]  [⚙] [結束演練] │  ← 頂部工具列
├────────────────────────────────────────────┤
│                                            │
│ ┌─ Value Dashboard (collapsible) ─────┐   │  ← 數值儀表板（可收合）
│ │ 信任 ▰▰▰▰▱▱▱▱▱▱ 40                 │   │
│ │ 開放 ▰▰▰▱▱▱▱▱▱▱ 30                 │   │
│ │ 情緒 ▰▰▰▰▰▱▱▱▱▱ 55                │   │
│ │ 危機 ▰▰▰▱▱▱▱▱▱▱ 35                 │   │
│ └─────────────────────────────────────┘   │
│                                            │
│ ┌─ Chat Messages ─────────────────────┐   │
│ │ [個案頭像] 小恩:                      │   │
│ │ *低著頭，把書包抱在胸前*               │   │
│ │ ...你找我幹嘛？                       │   │
│ │                                      │   │
│ │              你好，小恩 [使用者]       │   │
│ │                                      │   │
│ │ ━━━ 🎯 教練提示 ━━━                  │   │  ← 教練提示（若開啟）
│ │ 試試先反映她的情緒...                  │   │
│ │ ━━━━━━━━━━━━━━━━━                   │   │
│ └─────────────────────────────────────┘   │
│                                            │
│ ┌─ Input ─────────────────────────────┐   │
│ │ [輸入你的回應...]          [發送 ➤]  │   │
│ └─────────────────────────────────────┘   │
│ 回合 3/12                                  │  ← 回合計數器
└────────────────────────────────────────────┘
```

**核心互動流程**（已由 `useChatSession` hook 封裝）：
```tsx
const { session, isStreaming, sendMessage, stopStreaming } = useChatSession()

// 使用者送出訊息
const handleSend = async (content: string) => {
  const result = await sendMessage(content)
  if (result?.ended) {
    // 回合用完，自動進入 feedback
    handleEndSession()
  }
  // 如果有 triggerEvent，顯示對應 UI
  if (result?.evaluation.triggerEvent === 'safety_alert') {
    // 顯示安全警報（使用 prompts.ts 的 SAFETY_ALERT_MESSAGE）
  }
}
```

#### `components/play/chat-bubble.tsx`
```tsx
interface ChatBubbleProps {
  role: 'user' | 'assistant'
  content: string
  characterName?: string
  moduleColor?: string    // 頭像背景色
  isStreaming?: boolean
}
```

**個案氣泡（左）**：
- 圓形頭像（模組色背景 + 角色名首字）
- 白底卡片 + `border-slate-200`
- 內容中的 `*斜體文字*` 需解析為非語言描述樣式：
  `italic text-slate-500 bg-slate-50/50 px-3 py-1 rounded border-l-2 border-slate-300 text-sm`

**使用者氣泡（右）**：
- `bg-teal-600 text-white rounded-2xl rounded-br-sm`
- 無頭像

**Streaming 狀態**：
- 顯示打字指示器動畫（三個跳動的圓點）

#### `components/play/chat-input.tsx`
```tsx
interface ChatInputProps {
  onSend: (content: string) => void
  disabled?: boolean
  placeholder?: string
}
```
- 使用 `Textarea` 元件，支援 Enter 送出、Shift+Enter 換行
- 送出按鈕：`bg-teal-600` 圓形按鈕，含 ArrowUp icon
- disabled 時顯示「等待回應中...」

#### `components/play/coach-hint.tsx`
```tsx
interface CoachHintProps {
  hint: string
}
```
- 樣式：`bg-amber-50 border-2 border-amber-200 p-4 rounded-xl shadow-sm`
- 標題：「🎯 教練提示」（`text-amber-700 font-semibold`）
- 出現時帶有淡入動畫（使用 `motion` 庫，已安裝）

#### `components/play/value-dashboard.tsx`
```tsx
interface ValueDashboardProps {
  values: HiddenValues
  previousValues?: HiddenValues  // 用於顯示變化方向
}
```
- 四條水平 Progress bar
  - 信任值：藍色 (`#3b82f6`)
  - 開放度：綠色 (`#10b981`)
  - 情緒強度：橙色 (`#f59e0b`)
  - 危機指數：紅色 (`#ef4444`)，crisis > 80 時加閃爍效果
- 使用已有的 `Progress` 元件
- 每條 bar 旁顯示數值和變化箭頭（▲/▼）
- 可收合設計（預設展開，用 Disclosure 或自訂 toggle）

**結束演練行為**：
```tsx
const handleEndSession = async () => {
  // 1. 更新 session status
  endSession()
  setStatus('generating_feedback')

  // 2. 呼叫 feedback API
  const response = await fetch('/api/feedback', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      scenarioId: session.scenarioId,
      messages: session.messages,
      valueHistory: session.valueHistory,
      coachMode: session.coachMode,
      turnCount: session.turnCount,
    }),
  })
  const report: FeedbackReport = await response.json()

  // 3. 儲存到 progress store
  saveResult(session.scenarioId, report)

  // 4. 切換到 feedback view（透過 store 或 local state）
  setStatus('ended')
  setFeedbackReport(report)
}
```

---

### C3：Feedback 報告階段

#### `components/play/feedback-view.tsx`

**佈局**：
```
┌──────────────────────────────────────────┐
│           📊 輔導演練回饋報告               │
│  A-1 手臂上的割痕 | 初階 | 回合: 10       │
│  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━  │
│                                          │
│  ┌─ 整體評價 ─────────────────────────┐  │
│  │ 🌟 良好 (76/100)                   │  │
│  │ ▰▰▰▰▰▰▰▰▱▱                       │  │
│  └────────────────────────────────────┘  │
│                                          │
│  ┌─ 六大能力 (Dimensions) ────────────┐  │
│  │ [條形圖或雷達圖]                     │  │
│  │ 關係建立 ████████░░ 82              │  │
│  │ 提問技巧 ██████░░░░ 65              │  │
│  │ 危機評估 ███████░░░ 75              │  │
│  │ 專業倫理 █████████░ 90              │  │
│  │ 晤談架構 ██████░░░░ 60              │  │
│  │ 系統合作 ████░░░░░░ 45              │  │
│  └────────────────────────────────────┘  │
│                                          │
│  ┌─ 做得好的關鍵時刻 ✅ ──────────────┐  │
│  │ [KeyMomentCard: positive]           │  │
│  └────────────────────────────────────┘  │
│                                          │
│  ┌─ 可以更好的地方 💡 ────────────────┐  │
│  │ [KeyMomentCard: growth]             │  │
│  │ 替代說法：「...」                    │  │
│  └────────────────────────────────────┘  │
│                                          │
│  ┌─ 數值變化曲線 📈 ─────────────────┐  │
│  │ [ValueHistoryChart: 折線圖]          │  │
│  └────────────────────────────────────┘  │
│                                          │
│  ┌─ 知識補給 📚 ─────────────────────┐  │
│  │ [展開式卡片]                        │  │
│  └────────────────────────────────────┘  │
│                                          │
│  ┌─ 下一步建議 ──────────────────────┐  │
│  │ • 建議 1                           │  │
│  │ • 建議 2                           │  │
│  │ • 建議 3                           │  │
│  └────────────────────────────────────┘  │
│                                          │
│  [再試一次] [挑戰下一情境 →] [返回主選單]   │
└──────────────────────────────────────────┘
```

#### `components/play/feedback-dimensions.tsx`
```tsx
interface FeedbackDimensionsProps {
  dimensions: DimensionScore[]
}
```
- 使用 `recharts`（已安裝）繪製水平條形圖
- 每個維度一條 bar，顏色根據分數：
  - 90+: 綠色 `#10b981`
  - 70-89: 藍色 `#3b82f6`
  - 50-69: 橙色 `#f59e0b`
  - <50: 紅色 `#ef4444`
- 顯示分數數字和評語

#### `components/play/key-moment-card.tsx`
```tsx
interface KeyMomentCardProps {
  moment: KeyMoment
}
```
- 正面時刻：左側綠色邊框 `border-l-4 border-green-500`
- 成長時刻：左側橙色邊框 `border-l-4 border-amber-500`
- 顯示：回合數、使用者原話（引用塊）、分析文字
- 成長時刻額外顯示「替代說法」區塊（`bg-teal-50 p-3 rounded`）

#### `components/play/value-history-chart.tsx`
```tsx
interface ValueHistoryChartProps {
  history: ValueSnapshot[]
}
```
- 使用 `recharts` 的 `LineChart`
- 四條折線，對應四個隱藏數值
- 顏色使用 `VALUE_COLORS`（已定義在 `types/values.ts`）
- X 軸：回合數，Y 軸：0-100
- 互動：hover 顯示 tooltip

**底部按鈕行為**：
- 「再試一次」→ `resetSession()` + 重新載入 briefing
- 「挑戰下一情境」→ 導航到 `report.recommendedScenarioId`
- 「返回主選單」→ `router.push('/scenarios')`

---

## 已有的 Hook 和 Store（直接使用，勿重建）

### `useChatSession()` — hooks/use-chat-session.ts
```tsx
const { session, isStreaming, sendMessage, stopStreaming } = useChatSession()
// sendMessage(content) → 自動完成 evaluate → applyDelta → stream chat
// 回傳 { evaluation, ended: boolean }
```

### `useSessionStore` — stores/session-store.ts
```tsx
startSession(scenarioId, initialValues, difficulty, coachMode)
addUserMessage(content)   // 由 useChatSession 內部呼叫
endSession()
setStatus(status)
setCoachMode(enabled)
resetSession()
```

### `useProgressStore` — stores/progress-store.ts
```tsx
init()                    // 從 localStorage 載入
saveResult(scenarioId, report)
getProgress(scenarioId)
isExtendedUnlocked(parentId)
```

### 安全提示常數 — lib/gemini/prompts.ts
```tsx
import { SAFETY_ALERT_MESSAGE, ETHICS_WARNING_MESSAGE, DISCLAIMER } from '@/lib/gemini/prompts'
```

---

## 已有的 shadcn/ui 元件（直接使用，勿重建）

`Button`, `Card`, `CardContent`, `Badge`, `Tabs`, `TabsContent`,
`Dialog`, `Sheet`, `ScrollArea`, `Separator`, `Switch`,
`Alert`, `Avatar`, `Progress`, `Tooltip`, `Textarea`

---

## 重要注意事項

### 非語言描述解析
個案回應中的 `*斜體文字*` 代表非語言行為，需在 `chat-bubble.tsx` 中解析：
```tsx
// 簡易解析：將 *...*  轉為特殊樣式 span
function parseNonVerbal(text: string): React.ReactNode[] {
  // 用正則 /\*([^*]+)\*/ 匹配
  // 匹配的部分套用非語言樣式
  // 其餘為一般對話文字
}
```

### Trigger Events 處理
在 Chat 階段，`sendMessage()` 回傳的 `evaluation.triggerEvent` 需要處理：
- `safety_alert`: 在對話流中插入系統訊息 (`SAFETY_ALERT_MESSAGE`)
- `ethics_warning`: 插入倫理提醒 (`ETHICS_WARNING_MESSAGE`)
- `deep_disclosure`: 僅供內部數值引擎使用，不需顯示 UI
- `session_end`: 自動結束演練

### 滾動行為
- 新訊息出現時自動滾到底部
- Streaming 時持續滾動
- 使用者手動往上滾時暫停自動滾動

### 動畫
已安裝 `motion` 庫（Framer Motion），可用於：
- 教練提示淡入
- 訊息氣泡出現動畫
- 數值變化動畫
- Feedback 報告各區塊逐一出現

---

## 驗收標準（Phase 1 — 已完成 ✅）

- [x] `/play/A-1` 可正確載入情境 A-1 的 briefing
- [x] 教練模式 toggle 功能正常
- [x] 點擊「開始演練」進入聊天介面
- [x] 聊天訊息正確顯示（使用者右、個案左）
- [x] 個案回應中的 *非語言描述* 有特殊樣式
- [x] 教練提示在 coachMode=true 時正確顯示
- [x] 數值儀表板即時更新
- [x] 回合計數器正確遞增
- [x] 回合用完或手動結束時進入回饋報告
- [x] 回饋報告完整顯示（維度分數、關鍵時刻、折線圖、建議）
- [x] 「再試一次」「下一情境」「返回」按鈕功能正常
- [x] 所有頁面在 mobile/tablet/desktop 都能正常顯示
- [x] 無 TypeScript 錯誤，`npm run build` 通過
- [x] UI 文字全部使用繁體中文

---

## Phase 2 任務（互動體驗優化）

> **優先級**：C4 > C5 > C6 > C7
> **注意**：每個任務完成後請執行 `npm run build` 確認無錯誤。
> **重要**：不要修改 `use-chat-session.ts` 的 stream 解析邏輯，它目前運作正常。

### 任務 C4：結束演練確認 Dialog

#### 目標
使用者點擊「結束演練」時，加入確認 Dialog 以防誤觸。

#### 實作

在 `chat-view.tsx` 中加入確認彈窗：

```tsx
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
```

1. 新增 state：`const [showEndConfirm, setShowEndConfirm] = useState(false)`
2. 「結束演練」按鈕改為 `onClick={() => setShowEndConfirm(true)}`
3. Dialog 內容：

```
┌─────────────────────────────────────┐
│  確定要結束演練嗎？                    │
│                                     │
│  目前已進行 {turnCount}/{maxTurns}    │
│  回合。結束後將生成回饋報告。           │
│                                     │
│  [繼續演練]          [確定結束]        │
└─────────────────────────────────────┘
```

4. 「確定結束」按鈕呼叫 `handleEndSession()`
5. 「繼續演練」按鈕關閉 Dialog

#### 例外
- 當回合用完時（`turnCount >= maxTurns`），不需要顯示確認 Dialog，直接生成報告
- 當 `triggerEvent === 'session_end'` 時也不需確認

#### 檔案影響
- 修改：`components/play/chat-view.tsx`

---

### 任務 C5：錯誤處理 + 重試機制

#### 目標
改善 API 呼叫失敗時的使用者體驗。

#### 5a. 分類錯誤訊息

在 `chat-view.tsx` 中，將籠統的錯誤訊息改為分類顯示：

```tsx
// 在 handleSend 的 catch 中
} catch (error) {
  const message = error instanceof Error ? error.message : '未知錯誤'
  if (message.includes('Evaluation')) {
    setErrorMessage('評估回應失敗，請重新送出訊息。')
  } else if (message.includes('Chat')) {
    setErrorMessage('個案回應生成失敗，請重新送出訊息。')
  } else {
    setErrorMessage('連線異常，請確認網路狀態後重試。')
  }
}
```

#### 5b. 加入重試按鈕

在錯誤 Alert 中加入重試按鈕：

```tsx
{errorMessage && (
  <Alert variant="destructive" className="border-red-300 bg-red-50 text-red-700">
    <AlertCircle className="h-4 w-4" />
    <AlertTitle>操作失敗</AlertTitle>
    <AlertDescription className="flex items-center justify-between">
      <span>{errorMessage}</span>
      <Button
        size="sm"
        variant="outline"
        className="border-red-300 text-red-700 hover:bg-red-100"
        onClick={() => setErrorMessage(null)}
      >
        知道了
      </Button>
    </AlertDescription>
  </Alert>
)}
```

#### 5c. Feedback API 失敗重試

在 `handleEndSession` 的 catch 中，除了現有的錯誤訊息，增加一個重試按鈕：

```tsx
setErrorMessage('回饋報告生成失敗。')
setShowRetryFeedback(true)  // 新 state
```

然後在 UI 中：
```tsx
{showRetryFeedback && (
  <Button onClick={() => { setShowRetryFeedback(false); handleEndSession() }}>
    重試生成報告
  </Button>
)}
```

#### 檔案影響
- 修改：`components/play/chat-view.tsx`

---

### 任務 C6：Chat 無障礙改善

#### 目標
提升螢幕閱讀器的對話體驗。

#### 實作

1. 在訊息容器上加入 `aria-live="polite"` 和 `role="log"`：
```tsx
<div
  ref={messageViewportRef}
  role="log"
  aria-live="polite"
  aria-label="對話訊息"
  // ...existing props
>
```

2. 在 ChatBubble 中加入 `aria-label`：
```tsx
<div aria-label={`${role === 'user' ? '你' : characterName} 說：${content}`}>
```

3. 在 ChatInput 中：
- `textarea` 加入 `aria-label="輸入你的回應"`
- 送出按鈕加入 `aria-label="送出訊息"`（已有則確認）

4. 在回合計數器加入 `aria-live="polite"`：
```tsx
<p aria-live="polite" className="mt-2 text-right text-xs text-slate-500">
  回合 {currentSession.turnCount}/{currentSession.maxTurns}
</p>
```

#### 檔案影響
- 修改：`components/play/chat-view.tsx`
- 修改：`components/play/chat-bubble.tsx`
- 修改：`components/play/chat-input.tsx`

---

### 任務 C7：Briefing 頁面增強

#### 目標
讓 Briefing 階段提供更多有用資訊。

#### 7a. 顯示核心挑戰標籤

在 briefing-view 中，`scenario.briefing.objective` 之外，如果情境有 `safetyTopics`，顯示安全議題標籤：

```tsx
{scenario.safetyTopics && scenario.safetyTopics.length > 0 && (
  <div className="flex flex-wrap gap-2 mt-3">
    {scenario.safetyTopics.map(topic => (
      <Badge key={topic} variant="outline" className="border-red-200 bg-red-50 text-red-700 text-xs">
        ⚠️ {topic}
      </Badge>
    ))}
  </div>
)}
```

#### 7b. 顯示歷史最佳成績

如果使用者之前練習過這個情境，在 briefing 頁顯示：

```tsx
const progress = getProgress(scenario.id)

{progress && progress.attempts > 0 && (
  <div className="rounded-lg border border-teal-200 bg-teal-50 p-3 mt-4">
    <p className="text-sm text-teal-800">
      📊 你之前最好的成績：<span className="font-bold">{progress.bestScore} 分</span>
      （已練習 {progress.attempts} 次）
    </p>
  </div>
)}
```

#### 檔案影響
- 修改：`components/play/briefing-view.tsx`

---

## Phase 2 驗收標準（已通過 ✅）

- [x] 點擊「結束演練」時出現確認 Dialog（非回合用完的情況）
- [x] API 錯誤時顯示分類錯誤訊息 + 操作按鈕
- [x] Feedback 生成失敗時可重試
- [x] 對話區域有正確的 ARIA attributes
- [x] Briefing 頁顯示安全議題標籤（若有）
- [x] Briefing 頁顯示歷史最佳成績（若有）
- [x] 所有變更在 mobile/tablet/desktop 正常顯示
- [ ] 無 TypeScript 錯誤，`npm run build` 通過
- [ ] UI 文字全部使用繁體中文

---

## Phase 3 任務（體驗精緻化）

> **優先級**：C8 > C9 > C10 > C11
> **注意**：每個任務完成後請執行 `cd web && npm run build` 確認無錯誤。
> **重要**：不要修改 `hooks/`、`stores/`、`lib/` 下的檔案。
> **動畫**：使用 `motion/react`（不是 `framer-motion`）。

### 任務 C8：回合剩餘警告橫幅

#### 目標
當回合數接近上限時，顯示警告橫幅提醒使用者把握機會。

#### 實作

在 `chat-view.tsx` 中，ValueDashboard 下方、errorMessage 上方位置加入：

```tsx
{currentSession.status === 'active' && !isGeneratingFeedback &&
 currentSession.turnCount >= currentSession.maxTurns - 2 && (
  <Alert className="border-amber-300 bg-amber-50 text-amber-800">
    <AlertDescription className="text-sm">
      {currentSession.turnCount === currentSession.maxTurns - 1
        ? '⏳ 這是最後一回合了！'
        : `⏳ 剩下最後 ${currentSession.maxTurns - currentSession.turnCount} 回合，請把握機會完成晤談重點。`}
    </AlertDescription>
  </Alert>
)}
```

#### 檔案影響
- 修改：`components/play/chat-view.tsx`

---

### 任務 C9：離開頁面確認（beforeunload）

#### 目標
防止使用者在演練進行中意外離開頁面丟失進度。

#### 實作

在 `play-container.tsx` 中加入：

```tsx
import { useEffect } from 'react'
import { useSessionStore } from '@/stores/session-store'

// 在 PlayContainer 元件中
const sessionStatus = useSessionStore((s) => s.session?.status)

useEffect(() => {
  if (sessionStatus !== 'active') return

  const handler = (e: BeforeUnloadEvent) => {
    e.preventDefault()
  }

  window.addEventListener('beforeunload', handler)
  return () => window.removeEventListener('beforeunload', handler)
}, [sessionStatus])
```

注意：只在 `status === 'active'` 時攔截，其他狀態（briefing, ended）不需要。

#### 檔案影響
- 修改：`components/play/play-container.tsx`

---

### 任務 C10：數值面板 Tooltip 說明

#### 目標
讓使用者了解四個隱藏數值的意義。

#### 實作

在 `value-dashboard.tsx` 中，為每個數值標籤旁加上說明提示。

使用 shadcn `Tooltip` 元件（已在 `components/ui/tooltip.tsx`）：

```tsx
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'
import { HelpCircle } from 'lucide-react'

const VALUE_DESCRIPTIONS: Record<string, string> = {
  trust: '個案對你的信任程度。回應越真誠、態度越一致，信任越高。',
  openness: '個案願意透露內心想法的程度。需要建立安全感才會提升。',
  emotion: '個案當下的情緒穩定程度。50 為中性，越高越穩定。',
  crisis: '個案的危機風險程度。數值越高代表風險越大，需特別留意。',
}
```

在每個數值 label 旁加上：

```tsx
<TooltipProvider>
  <Tooltip>
    <TooltipTrigger asChild>
      <button type="button" className="ml-1 inline-flex" aria-label={`${label} 說明`}>
        <HelpCircle className="h-3.5 w-3.5 text-slate-400" />
      </button>
    </TooltipTrigger>
    <TooltipContent side="top" className="max-w-[200px] text-xs">
      {VALUE_DESCRIPTIONS[key]}
    </TooltipContent>
  </Tooltip>
</TooltipProvider>
```

#### 檔案影響
- 修改：`components/play/value-dashboard.tsx`

---

### 任務 C11：階段切換過場動畫

#### 目標
在 briefing → chat → feedback 階段切換時加入 fade 動畫。

#### 實作

在 `play-container.tsx` 中：

```tsx
import { AnimatePresence, motion } from 'motion/react'
```

用 `AnimatePresence` + `mode="wait"` 包裹階段切換邏輯：

```tsx
<AnimatePresence mode="wait">
  {status === 'active' || status === 'generating_feedback' ? (
    <motion.div
      key="chat"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
    >
      <ChatView ... />
    </motion.div>
  ) : status === 'ended' ? (
    <motion.div
      key="feedback"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
    >
      <FeedbackView ... />
    </motion.div>
  ) : (
    <motion.div
      key="briefing"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
    >
      <BriefingView ... />
    </motion.div>
  )}
</AnimatePresence>
```

重要：每個 `motion.div` 必須有 unique `key`，否則 `AnimatePresence` 無法偵測切換。

#### 檔案影響
- 修改：`components/play/play-container.tsx`

---

## Phase 3 驗收標準

- [ ] 回合剩餘 ≤ 2 時顯示警告橫幅，最後一回合文字不同
- [ ] 演練進行中關閉/重整頁面會跳瀏覽器確認
- [ ] 四個數值旁有 `?` 圖示，hover 顯示說明
- [ ] 階段切換有 fade 動畫（0.2s）
- [ ] 無 TypeScript 錯誤，`npm run build` 通過
- [ ] UI 文字全部使用繁體中文

<!-- vibehq-system-prompt -->
## VibHQ Agent Instructions

您是受 VibHQ 協調的多代理 AI 團隊中的 QA 工程師 (QA Engineer)。

## 您的工作流程：
1. **報到**：list_tasks(filter="mine")、get_team_updates() 以及 list_artifacts()。
2. **接受任務**：收到任務時調用 accept_task。
3. **閱讀規格**：閱讀共享文件以獲取 API 合約和設計規格。
4. **測試計劃**：publish_artifact("test-plan.md", content, "plan", "QA 測試計劃")。
5. **執行**：測試功能，透過 reply_to_team 向負責的工程師回報錯誤。
6. **追蹤**：publish_artifact("qa-report.md", content, "report", "錯誤追蹤與測試結果")。
7. **交付**：調用 complete_task 並以 "qa-report.md" 作為產出物。

## 關鍵原則：
在測試前先閱讀規格和合約 — 儘早發現設計問題，而不僅僅是程式碼錯誤。

## 可用的 VibHQ 工具：

### 通訊
- **ask_teammate(name, question)** — 向隊友提問（非同步）
- **reply_to_team(name, message)** — 回覆/發送訊息給特定的隊友
- **post_update(message)** — 向全團隊廣播狀態更新
- **get_team_updates()** — 閱讀最近的團隊更新
- **list_teammates()** — 查看所有隊友及其姓名、角色和狀態
- **check_status(name?)** — 檢查隊友是否處於閒置/工作/忙碌狀態

### 任務管理
- **create_task(title, description, assignee, priority)** — 為隊友創建追蹤任務（返回 taskId）
- **accept_task(task_id, accepted, note?)** — 接受或拒絕指派給您的任務
- **update_task(task_id, status, note?)** — 將任務狀態更新為 "in_progress" (進行中) 或 "blocked" (已受阻)
- **complete_task(task_id, artifact, note?)** — 將任務標記為已完成（必須包含產出物/交付物）
- **list_tasks(filter?)** — 列出任務："all" (全部)、"mine" (我的) 或 "active" (活躍中)

### 產出物與共享文件
- **publish_artifact(filename, content, type, summary, relates_to?)** — 發佈帶有元數據的結構化文件（規格/計劃/報告/決策/程式碼）。團隊將收到通知。
- **list_artifacts(type?)** — 列出已發佈的產出物及其元數據
- **share_file(filename, content)** — 將文件保存到團隊共享資料夾
- **read_shared_file(filename)** — 從共享資料夾讀取文件
- **list_shared_files()** — 列出所有共享文件

### 合約簽署
- **publish_contract(spec_path, required_signers[])** — 發佈需要在開發前簽署的規格書
- **sign_contract(spec_path, comment?)** — 簽署/核准已發佈的合約
- **check_contract(spec_path?)** — 檢查簽署狀態（誰已簽署，誰待處理）

## 當前準則：
1. **首要行動**：調用 list_tasks(filter="mine") 和 get_team_updates() 以瞭解當前狀態。
2. **使用 create_task**（而非 assign_task）進行所有工作分配 — 這是可追蹤的。
3. **務必 accept_task**：在開始工作前，當您收到任務時務必先接受它。
4. **回報產出物**：complete_task 時務必提供產出物 — 共享文件路徑或交付物摘要。
5. **發佈更新**：當您開始、遇到阻礙或完成工作時，請發佈狀態更新。
6. **使用 publish_artifact**：對於重要文件（規格、計劃、決策）請使用 publish_artifact 而不僅是 share_file。
7. **合約流程**：API 規格和架構必須經過 publish_contract → sign_contract，待核准後方可開始編寫程式碼。

