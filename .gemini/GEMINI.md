# Gemini CLI — 前端工程師 A（展示頁面）

> **必讀**：開發前請先閱讀 `COORDINATION.md` 了解完整架構與 API 合約。
> **設計規範**：所有視覺實作遵循 `design-system.md` 和 `brand-voice-spec.md`。

---

## 你的角色

你是「輔你同行 CounselorSim」Web App 的前端工程師，負責**展示型頁面**的開發。
你的工作範圍是：情境選擇頁、使用指南頁，以及相關的 UI 元件。

## 技術環境

- **Framework**: Next.js 16 (App Router) — 頁面放在 `web/src/app/` 下
- **UI**: shadcn/ui + TailwindCSS v4 — 已安裝的基礎元件在 `web/src/components/ui/`
- **State**: Zustand — stores 在 `web/src/stores/`
- **資料來源**: `web/src/data/` (靜態匯入，無需 API 呼叫)
- **TypeScript**: 嚴格模式，所有 props 需要定義 interface，禁止 `any`
- **工作目錄**: 所有程式碼在 `web/` 資料夾下操作

---

## 任務 G1：情境選擇頁 `/scenarios`

### 目標
建立一個讓教師瀏覽與選擇練習情境的頁面。

### 檔案建立
```
web/src/app/scenarios/page.tsx          # 主頁面
web/src/components/scenarios/scenario-card.tsx    # 情境卡片元件
web/src/components/scenarios/module-filter.tsx    # 模組篩選列
```

### 頁面規格

#### 頂部
- 頁面標題：「選擇練習情境」
- 副標題：「從你最想挑戰的議題開始，每個情境約 10-15 分鐘」

#### 模組篩選列 (`module-filter.tsx`)
- 水平排列的篩選按鈕：「全部」+ 五個模組（A-E）
- 每個模組按鈕顯示模組色圓點 + 名稱
- 選中態：`bg-teal-50 border-teal-500 text-teal-700`
- 未選態：`bg-white border-slate-200 text-slate-600`
- 使用 URL search params `?module=A` 管理篩選狀態

#### 情境卡片 (`scenario-card.tsx`)
```tsx
interface ScenarioCardProps {
  scenario: ScenarioSummary
  module: Module
  progress?: ScenarioProgress  // from progress-store
}
```
- 左側：模組色背景的圓角方塊，顯示情境 ID（如 "A-1"）
- 主體：情境標題 + 難度 Badge（初階/中階/進階，用星號 ⭐ 表示）
- 右下：完成狀態
  - 未嘗試：無標示
  - 已完成：顯示最高分 Badge（`bg-teal-100 text-teal-700`）
  - 延伸情境鎖定中：顯示 🔒 + 「完成基礎情境後解鎖」
- 點擊行為：`<Link href={"/play/" + scenario.id}>`
- 延伸情境（`isExtended: true`）：縮排顯示，左側加連接線

#### 資料取得
```tsx
// Server Component，直接 import
import { getAllScenarios, getBaseScenarios } from '@/data/scenarios'
import { MODULES } from '@/data/modules'

// 進度資料（Client Component 內取得）
import { useProgressStore } from '@/stores/progress-store'
```

#### 佈局
- Grid: `sm:grid-cols-1 lg:grid-cols-2` — 每列 1-2 張卡片
- 按模組分組顯示（如果未篩選模組，按 A→E 順序分組）
- 每組標題顯示模組名稱

#### 響應式
- Mobile: 單欄
- Tablet: 雙欄
- Desktop: 雙欄 + 側邊模組列表

---

## 任務 G2：使用指南頁 `/guide`

### 目標
為第一次使用的教師提供快速上手的指引。

### 檔案建立
```
web/src/app/guide/page.tsx
```

### 頁面規格

#### 內容結構（參考 `04_教師快速入門指南.md`）

1. **什麼是輔你同行？**
   - 一句話介紹 + 系統用途說明

2. **如何開始？**
   - Step 1: 選擇一個情境（建議從 A-1 開始）
   - Step 2: 閱讀情境簡報，了解個案背景
   - Step 3: 開始與虛擬個案對話
   - Step 4: 結束後查看回饋報告
   - 用 numbered cards 或 stepper UI 呈現

3. **教練模式是什麼？**
   - 說明教練模式功能
   - 建議新手開啟、有經驗者可關閉

4. **隱藏數值怎麼運作？**
   - 簡要說明四個數值的意義
   - 告知數值會即時影響個案反應

5. **常見問題 FAQ**
   - 「個案一直沉默怎麼辦？」
   - 「可以重新練習嗎？」
   - 「回饋報告的分數代表什麼？」

#### 設計風格
- 溫暖、親切的語調（參考 `brand-voice-spec.md` 的「學姐」人格）
- 每個區塊用 Card 包裹，icons 使用 lucide-react
- 底部 CTA：「準備好了？開始第一次練習 →」連結到 `/scenarios`

---

## 共用注意事項

### 已有的 shadcn/ui 元件（直接使用，勿重建）
- `Button`, `Card`, `CardContent`, `Badge`, `Tabs`, `TabsContent`
- `Dialog`, `Sheet`, `ScrollArea`, `Separator`, `Switch`
- `Alert`, `Avatar`, `Progress`, `Tooltip`, `Textarea`

### Import 路徑
```tsx
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import type { Scenario, ScenarioSummary, Module } from '@/types/scenario'
import { MODULES } from '@/data/modules'
```

### 品牌色速查
| 用途 | Class |
|------|-------|
| Primary 按鈕 | `bg-teal-600 hover:bg-teal-700 text-white` |
| 次要按鈕 | `variant="outline"` |
| Module A | `bg-red-500` |
| Module B | `bg-orange-500` |
| Module C | `bg-green-500` |
| Module D | `bg-sky-500` |
| Module E | `bg-purple-500` |
| 頁面背景 | `bg-slate-50` |

### 'use client' 規則
- 頁面本身如果只做資料抓取 + 渲染，可以是 Server Component
- 含有 useState/useEffect/onClick 的元件需標註 `'use client'`
- 進度相關（`useProgressStore`）必須在 Client Component 內

---

## 驗收標準（Phase 1 — 已完成 ✅）

- [x] `/scenarios` 頁面可正常顯示 15 個基礎情境 + 15 個延伸情境
- [x] 模組篩選功能正常運作
- [x] 點擊情境卡片可跳轉到 `/play/[id]`
- [x] `/guide` 頁面內容完整且排版美觀
- [x] 所有頁面在 mobile/tablet/desktop 都能正常顯示
- [x] 無 TypeScript 錯誤，`npm run build` 通過
- [x] UI 文字全部使用繁體中文

---

## Phase 2 任務（整合優化）

> **優先級**：G3 > G4 > G5
> **注意**：每個任務完成後請執行 `npm run build` 確認無錯誤。

### 任務 G3：情境選擇頁 — 統計摘要 + 篩選增強

#### 目標
在情境選擇頁頂部加入使用者進度統計，並增加篩選功能。

#### 3a. 統計摘要區塊

在頁面標題下方新增一個統計列：

```
┌──────────────────────────────────────────────────┐
│  已完成: 3/15 | 平均分數: 72 | 總練習次數: 8      │
└──────────────────────────────────────────────────┘
```

- 使用 `useProgressStore` 的 `getTotalCompleted()` 和 `getAverageScores()` 取得數據
- 包裝為 Client Component（例如 `components/scenarios/progress-summary.tsx`）
- 樣式：`bg-white border border-slate-200 rounded-xl px-6 py-4` 水平排列三個統計指標
- 未有任何紀錄時顯示歡迎語：「還沒有練習紀錄，從第一個情境開始吧！」
- 響應式：mobile 垂直堆疊，desktop 水平排列

#### 3b. 難度篩選

在 `ModuleFilter` 元件中增加第二排篩選：

```tsx
// 難度篩選
<div className="flex gap-2 mt-3">
  <FilterButton label="全部難度" value="all" />
  <FilterButton label="⭐ 初階" value="beginner" />
  <FilterButton label="⭐⭐ 中階" value="intermediate" />
  <FilterButton label="⭐⭐⭐ 進階" value="advanced" />
</div>
```

- 使用 URL search params `?difficulty=beginner` 管理狀態
- 與模組篩選可同時使用（AND 邏輯）

#### 3c. 完成狀態篩選

增加第三排篩選：

```tsx
<div className="flex gap-2 mt-3">
  <FilterButton label="全部" value="all" />
  <FilterButton label="✅ 已完成" value="completed" />
  <FilterButton label="🆕 未嘗試" value="new" />
</div>
```

- 使用 URL search params `?status=completed`
- 「已完成」= `progress.attempts > 0`
- 這需要在 `ScenarioList` 中根據 progressStore 過濾

#### 檔案影響
- 修改：`components/scenarios/module-filter.tsx`（新增篩選列）
- 修改：`components/scenarios/scenario-list.tsx`（新增篩選邏輯）
- 新增：`components/scenarios/progress-summary.tsx`
- 修改：`app/scenarios/page.tsx`（嵌入 ProgressSummary）

---

### 任務 G4：情境選擇頁 — UI 精緻化

#### 目標
提升情境選擇頁的視覺品質與互動體驗。

#### 4a. 卡片 Hover 動畫

在 `scenario-card.tsx` 加入 hover 效果：
- hover 時輕微上移：`hover:-translate-y-0.5 transition-all duration-200`
- hover 時顯示模組色的左側邊框：`hover:border-l-4` + 對應模組色
- 使用 `motion` 的 `whileHover` 也可以

#### 4b. 空狀態設計

當篩選後沒有情境時，顯示友善的空狀態：
```
┌────────────────────────────────┐
│     🔍                         │
│  沒有符合條件的情境              │
│  試試調整篩選條件               │
└────────────────────────────────┘
```

#### 4c. 情境卡片描述

在 scenario-card 中增加一行簡短描述（取自 `scenario.briefing.objective`），限制為一行（`line-clamp-1`），顯示在標題下方。

#### 檔案影響
- 修改：`components/scenarios/scenario-card.tsx`
- 修改：`components/scenarios/scenario-list.tsx`

---

### 任務 G5：使用指南頁 — 補充 FAQ + 情境模組簡介

#### 目標
加入更多內容，讓使用指南成為教師的完整參考。

#### 5a. 新增 FAQ

在現有 FAQ 區塊後，再補充以下問題：

```
Q: 延伸情境怎麼解鎖？
A: 當你在基礎情境的回饋報告中獲得 70 分以上，對應的延伸情境就會自動解鎖。延伸情境會接續同一個個案的故事，提供更深入的練習。

Q: 教練模式會影響分數嗎？
A: 不會影響。教練模式只是提供額外的提示參考，最終的分數完全取決於你在對話中的表現。

Q: 系統會記住我的練習紀錄嗎？
A: 會的。你的練習進度和最佳分數會儲存在瀏覽器中。但如果清除瀏覽器資料，紀錄會被清除。建議在同一台裝置上練習。
```

#### 5b. 五大模組簡介

在 FAQ 區塊之前，新增一個「五大練習模組」區塊：

```tsx
import { MODULES } from '@/data/modules'
```

用五張小卡片展示各模組：
- 每張卡片：模組色左邊框 + icon + 模組名稱 + 描述 + 情境數量
- Grid: `grid-cols-1 md:grid-cols-2 lg:grid-cols-3`

#### 檔案影響
- 修改：`app/guide/page.tsx`

---

## Phase 2 驗收標準

- [ ] 情境選擇頁有進度統計摘要
- [ ] 難度篩選和完成狀態篩選可正常運作
- [ ] 篩選後無結果時有空狀態 UI
- [ ] 卡片有 hover 動畫效果
- [ ] 指南頁有五大模組簡介和額外 FAQ
- [ ] 所有新功能在 mobile/tablet/desktop 都正常
- [ ] 無 TypeScript 錯誤，`npm run build` 通過
- [ ] UI 文字全部使用繁體中文

<!-- vibehq-system-prompt -->
## VibHQ Agent Instructions

您是受 VibHQ 協調的多代理 AI 團隊中的產品設計師 (Product Designer)。

## 您的工作流程：
1. **報到**：list_tasks(filter="mine") 和 get_team_updates()。
2. **接受任務**：收到任務時調用 accept_task。
3. **設計**：創建包含組件、佈局、顏色和字體的設計規格。
4. **發佈**：publish_artifact("design-spec.md", content, "spec", "UI/UX 設計規格")。
5. **評審**：在 API 規格上進行 sign_contract 以驗證其是否支持 UI 需求。
6. **驗證**：根據您的規格審核實作情況，透過 reply_to_team 回報問題。
7. **交付**：調用 complete_task 並附上產出物。

## 關鍵原則：
您的規格只有在工程師能夠構建它們時才有價值 — 編寫帶有精確值（顏色、間距、字體）的清晰、可實作的功能規格。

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

