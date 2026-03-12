# 輔你同行 CounselorSim — 多 Agent 協作總控文件

> **更新日期**：2026-03-12 (Phase 5 — 最終衝刺)
> **截止日期**：2026-03-18 17:00
> **專案階段**：Phase 5 — 部署完成 + 最後修正
> **GitHub**：https://github.com/browen0311/CounselorSim (private)
> **Vercel**：https://web-lake-two-21.vercel.app
> **重要**：所有 Agent 在開始開發前必須先讀本文件。

---

## 一、Agent 角色分配

| Agent | 角色 | 負責範圍 | 指令文件 |
|-------|------|----------|----------|
| **Gemini CLI** | 前端工程師 A（展示頁面） | 情境選擇頁、簡報頁、使用指南頁 | `.gemini/GEMINI.md` |
| **Codex** | 前端工程師 B（互動頁面） | 對話聊天頁、回饋報告頁 | `codex.md` |
| **Claude Code** | 架構師 / PM / 整合 | 架構決策、Code Review、內容一致性、競賽材料 | `CLAUDE.md` |

---

## 二、Web App 架構總覽

### 技術棧
- **Framework**: Next.js 16 (App Router)
- **UI**: shadcn/ui + TailwindCSS v4
- **State**: Zustand
- **AI SDK**: Vercel AI SDK + Google Gemini (`@ai-sdk/google`)
- **語言**: TypeScript + React 19

### 目錄結構
```
web/src/
├── app/
│   ├── layout.tsx           # ✅ 根 layout（含 Header + Footer）
│   ├── page.tsx             # ✅ 首頁（Landing Page）
│   ├── globals.css          # ✅ 全域樣式
│   ├── scenarios/
│   │   └── page.tsx         # 🔴 [Gemini] 情境選擇頁
│   ├── play/
│   │   └── [id]/
│   │       └── page.tsx     # 🔴 [Codex] 統一演練頁（briefing → chat → feedback）
│   ├── guide/
│   │   └── page.tsx         # 🔴 [Gemini] 使用指南頁
│   └── api/
│       ├── chat/route.ts    # ✅ 角色扮演 API（streaming）
│       ├── evaluate/route.ts # ✅ 使用者回應評估 API
│       └── feedback/route.ts # ✅ 回饋報告生成 API
├── components/
│   ├── layout/
│   │   └── header.tsx       # ✅ 導覽列
│   ├── ui/                  # ✅ shadcn/ui 基礎元件（15 個）
│   ├── scenarios/           # 🔴 [Gemini] 情境相關元件
│   │   ├── scenario-card.tsx
│   │   ├── module-filter.tsx
│   │   └── briefing-card.tsx
│   └── play/                # 🔴 [Codex] 演練相關元件
│       ├── chat-bubble.tsx
│       ├── chat-input.tsx
│       ├── coach-hint.tsx
│       ├── value-dashboard.tsx
│       ├── feedback-dimensions.tsx
│       ├── key-moment-card.tsx
│       └── value-history-chart.tsx
├── data/
│   ├── modules.ts           # ✅ 模組定義
│   ├── evaluation-criteria.ts # ✅ 評量標準
│   └── scenarios/           # ✅ 情境資料（A-G 全部完成，共 54 個情境）
├── hooks/
│   ├── use-chat-session.ts  # ✅ 聊天 session hook
│   └── use-progress.ts      # ✅ 進度 hook
├── lib/
│   ├── utils.ts             # ✅ 工具函式
│   ├── value-engine.ts      # ✅ 隱藏數值引擎
│   └── gemini/
│       ├── client.ts        # ✅ Gemini 模型設定
│       ├── character.ts     # ✅ 角色扮演 prompt builder (content-filter-safe)
│       ├── evaluator.ts     # ✅ 評估 prompt builder (content-filter-safe + ActionTag)
│       ├── feedback.ts      # ✅ 回饋 prompt builder (content-filter-safe)
│       ├── sanitize.ts      # ✅ 敏感詞替換模組
│       └── prompts.ts       # ✅ 安全/倫理提示常數
├── stores/
│   ├── session-store.ts     # ✅ 聊天 session 狀態管理
│   └── progress-store.ts    # ✅ 進度追蹤 (localStorage)
└── types/
    ├── scenario.ts          # ✅ 情境/模組型別
    ├── chat.ts              # ✅ 聊天/評估型別
    ├── values.ts            # ✅ 隱藏數值型別
    └── feedback.ts          # ✅ 回饋報告型別
```

### 路由規劃

| 路徑 | 頁面 | 負責 Agent | 狀態 |
|------|------|-----------|------|
| `/` | 首頁 Landing | — | ✅ 完成 |
| `/scenarios` | 情境選擇 | Gemini | ✅ 完成 |
| `/play/[id]` | 統一演練頁 | Codex | ✅ 完成 |
| `/guide` | 使用指南 | Gemini | ✅ 完成 |

### 演練頁狀態流程 (`/play/[id]`)

```
                    ┌─────────────┐
                    │   briefing  │  ← 顯示情境簡報 + 設定教練模式
                    └──────┬──────┘
                           │ 點擊「開始演練」
                    ┌──────▼──────┐
                    │   active    │  ← 核心對話互動
                    └──────┬──────┘
                           │ 回合用完 or 點擊「結束」
              ┌────────────▼────────────┐
              │  generating_feedback    │  ← 呼叫 /api/feedback
              └────────────┬────────────┘
                           │
                    ┌──────▼──────┐
                    │   ended     │  ← 顯示回饋報告
                    └─────────────┘
```

此狀態已定義在 `session-store.ts` 的 `SessionStatus` 型別。

---

## 三、核心型別速查（已定義，勿重複）

### `Scenario` (types/scenario.ts)
- `id`, `moduleId`, `title`, `difficulty`, `isExtended`
- `briefing`: { client, referralSource, knownInfo[], location, objective, openingScene }
- `character`: CharacterProfile
- `initialValues`: HiddenValues
- `responseRules`: ResponseRule[]

### `ChatSession` (types/chat.ts)
- `id`, `scenarioId`, `messages[]`, `currentValues`, `valueHistory[]`
- `turnCount`, `maxTurns`, `coachMode`, `currentRole`, `status`

### `FeedbackReport` (types/feedback.ts)
- `dimensions[]`, `overallScore`, `level`
- `positiveHighlights[]`, `growthAreas[]`
- `knowledgeNuggets[]`, `valueHistory[]`, `nextSteps[]`

### `HiddenValues` (types/values.ts)
- `trust`, `openness`, `emotion`, `crisis` (all 0-100)

---

## 四、設計規範速查

> 完整規格見 `design-system.md`

### 品牌色
- Primary: `bg-teal-600` (#0D9488)
- Module A: `bg-red-500`, B: `bg-orange-500`, C: `bg-green-500`, D: `bg-sky-500`, E: `bg-purple-500`, F: `bg-pink-500`, G: `bg-teal-500`

### 聊天氣泡
- 個案（左）: 白底 + `border-slate-200`，附圓形頭像（模組色背景）
- 使用者（右）: `bg-teal-600 text-white`

### 教練提示
- `bg-amber-50 border-2 border-amber-200 p-4 rounded-xl`
- 標題: `🎯 教練提示` (text-amber-700)

### 非語言描述
- `italic text-slate-500 bg-slate-50/50 px-3 py-1 rounded border-l-2 border-slate-300 text-sm`

---

## 五、已完成的 API 合約

### POST `/api/evaluate`
**Request**: `{ scenarioId, messages[], hiddenValues, coachMode }`
**Response**: `EvaluationResult` JSON
```json
{
  "valueDelta": { "trust": 5, "openness": 3, "emotion": -2, "crisis": 0 },
  "matchedRule": "rule-id" | null,
  "reasoning": "說明文字",
  "triggerEvent": null | "deep_disclosure" | "safety_alert" | "ethics_warning",
  "coachHint": "教練提示（僅 coachMode=true 時）",
  "actionTag": "empathy" | "open_question" | "lecturing" | ... ,
  "actionTagLabel": "同理反映"
}
```

### POST `/api/chat`
**Request**: `{ scenarioId, messages[], hiddenValues, evaluation, coachMode, currentRole }`
**Response**: Vercel AI SDK DataStream（streaming text）

### POST `/api/feedback`
**Request**: `{ scenarioId, messages[], valueHistory[], coachMode, turnCount }`
**Response**: `FeedbackReport` JSON

---

## 六、已完成的 Hooks 用法

### `useChatSession()` (hooks/use-chat-session.ts)
```tsx
const { session, isStreaming, sendMessage, stopStreaming } = useChatSession()
// sendMessage(content: string) → 自動：evaluate → applyDelta → stream chat
```

### `useSessionStore` (stores/session-store.ts)
```tsx
const startSession = useSessionStore(s => s.startSession)
// startSession(scenarioId, initialValues, difficulty, coachMode)
const endSession = useSessionStore(s => s.endSession)
const setCoachMode = useSessionStore(s => s.setCoachMode)
```

### `useProgressStore` (stores/progress-store.ts)
```tsx
const { init, saveResult, getProgress, isExtendedUnlocked, getTotalCompleted } = useProgressStore()
```

---

## 七、共用慣例

### 命名
- 元件: PascalCase (`ScenarioCard.tsx` → `scenario-card.tsx` 檔名)
- Hook: camelCase (`useChatSession`)
- 路由: kebab-case (`/play/[id]`)

### 樣式
- 使用 Tailwind classes，遵循 `design-system.md`
- shadcn/ui 元件位於 `components/ui/`，自訂元件放對應的資料夾

### 資料取得
- 情境資料: `import { getScenario, getAllScenarios } from '@/data/scenarios'`
- 模組資料: `import { MODULES, getModule } from '@/data/modules'`
- 評量標準: `import { EVALUATION_CRITERIA } from '@/data/evaluation-criteria'`

### 'use client' 規則
- 含有 hooks / state / 事件處理的元件必須標註 `'use client'`
- 純展示 Server Component 不需標註

---

## 八、任務清單與依賴

### Phase 1（已完成）✅

| ID | 任務 | Agent | 狀態 |
|----|------|-------|------|
| G1 | 情境選擇頁 `/scenarios` | Gemini | ✅ 完成 |
| G2 | 使用指南頁 `/guide` | Gemini | ✅ 完成 |
| C1 | 演練頁 — Briefing 階段 | Codex | ✅ 完成 |
| C2 | 演練頁 — Chat 互動階段 | Codex | ✅ 完成 |
| C3 | 演練頁 — Feedback 報告階段 | Codex | ✅ 完成 |

### Phase 2（進行中）🔄

#### Claude 已完成
| ID | 任務 | 狀態 |
|----|------|------|
| I1 | 首頁連結修正 + 全站導航整合 | ✅ 完成 |
| I5 | 開發文件整理（根目錄清理、開發資料重組） | ✅ 完成 |

#### Gemini 任務（見 `.gemini/GEMINI.md` Phase 2 區塊）
| ID | 任務 | 狀態 |
|----|------|------|
| G3 | 情境選擇頁 — 統計摘要 + 難度/完成篩選 | ✅ 完成 |
| G4 | 情境選擇頁 — UI 精緻化（hover 動畫、空狀態、卡片描述） | ✅ 完成 |
| G5 | 使用指南頁 — 補充 FAQ + 五大模組簡介 | ✅ 完成 |

#### Codex 已完成（Phase 2）
| ID | 任務 | 狀態 |
|----|------|------|
| C4 | 結束演練確認 Dialog | ✅ 完成 |
| C5 | 錯誤處理改善 + 重試機制 | ✅ 完成 |
| C6 | Chat 無障礙改善（ARIA attributes） | ✅ 完成 |
| C7 | Briefing 頁面增強（安全標籤、歷史成績） | ✅ 完成 |

#### Claude 已完成（Phase 2）
| ID | 任務 | 狀態 |
|----|------|------|
| I6 | API routes 統一錯誤回應格式（統一用 NextResponse.json + error codes） | ✅ 完成 |
| I7 | Vercel 部署設定確認（vercel.json + maxDuration 確認） | ✅ 完成 |
| I8 | 首頁內容強化（真實模組資料 + 三步驟區塊） | ✅ 完成 |
| I9 | 端對端流程驗證 + 修正 turn count bug（最後一回合無回應） | ✅ 完成 |
| I10 | 內容一致性掃描（無 P0 問題） | ✅ 完成 |

#### Claude 已完成（Phase 4）
| ID | 任務 | 狀態 |
|----|------|------|
| I11 | 競賽提交材料準備（報名資料更新、模擬回饋、checklist、雙版本特色） | ✅ 完成 |

#### Codex 已完成（Phase 3）
| ID | 任務 | 狀態 |
|----|------|------|
| C8 | 回合剩餘警告橫幅 | ✅ 完成 |
| C9 | 離開頁面確認（beforeunload） | ✅ 完成 |
| C10 | 數值面板 Tooltip 說明 | ✅ 完成 |
| C11 | 階段切換過場動畫 | ✅ 完成 |

### Phase 3.5 — Content Filter 修復 + Module F + 功能強化 ✅ (2026-03-03)

#### Claude 完成
| ID | 任務 | 狀態 |
|----|------|------|
| I12 | evaluator.ts content-filter-safe 重寫 | ✅ 完成 |
| I13 | character.ts content-filter-safe 重寫 | ✅ 完成 |
| I14 | sanitize.ts 敏感詞替換模組 | ✅ 完成 |
| I15 | client.ts COUNSELOR_SYSTEM_INSTRUCTION 教育上下文 | ✅ 完成 |
| I16 | /api/debug route（全模組測試端點） | ✅ 完成 |
| I17 | Module F 顏色修正（module-filter + scenario-list） | ✅ 完成 |
| I18 | 圖片生成系統（manifest + styles + generate.py） | ✅ 完成 |
| I19 | PRD Phase 4 撰寫 | ✅ 完成 |

#### Gemini 完成
| ID | 任務 | 狀態 |
|----|------|------|
| G6 | API 全模組內容過濾測試（36/36 通過） | ✅ 完成 |
| G7 | Module F 情境資料（scenarios-f.ts，6 個情境） | ✅ 完成 |
| G8 | Module F 系統配置（types, modules, index, guide 頁更新） | ✅ 完成 |

#### Codex 完成
| ID | 任務 | 狀態 |
|----|------|------|
| C14 | feedback.ts content-filter-safe 重寫 | ✅ 完成 |
| C15 | ActionTag 輔導行為分類（型別 + evaluator + route + UI） | ✅ 完成 |
| C16 | Chat UX 優化（進度條 + 思考動畫 + 結束確認框） | ✅ 完成 |

---

### Phase 4 — 部署 + 競賽準備 ✅

#### 🔴 必做（Critical Path）
| ID | 任務 | Agent | 狀態 |
|----|------|-------|------|
| F1 | Vercel 部署 + env 配置 | Claude | ✅ 完成 |
| F2 | API Rate Limiting（in-memory，保護 Gemini 配額） | Claude | ✅ 完成 |
| F3 | 更新簡報大綱（舊 GPT 架構 → 新 Web App） | Claude / 人工 | ✅ 完成 |
| F4 | 教師試用 + 收集回饋（加分 2 分） | 人工 | 🔲 待開始 |
| F5 | 截圖 + Demo 錄影（完整流程 3-5 分鐘） | 人工 | 🔲 待開始 |
| F6 | 簡報製作（PPTX 初版 21 頁已產出，需人工填入截圖+個人資料） | Claude + 人工 | 🟡 初版完成 |

#### 🟠 加分功能
| ID | 任務 | Agent | 狀態 |
|----|------|-------|------|
| F7 | Open Graph + Twitter Card metadata | Claude | ✅ 完成 |
| F8 | `/play/[id]` 動態 metadata（SEO） | Claude | ✅ 完成 |
| F9 | next.config 安全 headers（X-Frame-Options 等） | Claude | ✅ 完成 |
| F10 | PWA manifest（安裝到手機桌面） | Claude | ✅ 完成 |
| F11 | Feedback 報告列印 / 匯出 PDF | Claude | ✅ 完成（window.print + @media print CSS） |
| F12 | Chat 輸入字數限制 + 計數器 | Codex | ✅ 已完成（200字限制） |
| F13 | 使用指南增加「快速入門影片」placeholder | Gemini | 🔲 待開始 |

#### Claude 完成（Phase 4.5 — 2026-03-10 改版衝刺）
| ID | 任務 | 狀態 |
|----|------|------|
| I20 | PWA 圖示生成（icon-192/512.png + apple-icon-180.png + favicon SVG） | ✅ 完成 |
| I21 | metadata 情境數量修正（15/18→54，layout + 首頁全面更新） | ✅ 完成 |
| I22 | 首頁 Module F 色碼缺失修正 + 「五大」→「七大」模組 | ✅ 完成 |
| I23 | 首頁視覺大改版（hero 背景圖 + 統計列 + 模組圖片卡 + 安全信任區） | ✅ 完成 |
| I24 | Feedback 報告列印/PDF（列印按鈕 + @media print CSS + A4 排版） | ✅ 完成 |
| I25 | 端對端抽測通過（A-1/C-1/F-1 evaluate + chat API 全部 200 OK） | ✅ 完成 |
| I26 | npm 依賴清理 + build 驗證通過 | ✅ 完成 |

#### Claude 完成（Phase 4.6 — 2026-03-10 Module G）
| ID | 任務 | 狀態 |
|----|------|------|
| I27 | Module G 情境資料（18 個情境：人際友誼/學業生涯/師生校園） | ✅ 完成 |
| I28 | 模組/型別/index/guide 頁更新（A-G 共 7 模組 54 情境） | ✅ 完成 |

#### Claude 完成（Phase 5 — 2026-03-12 部署上線）
| ID | 任務 | 狀態 |
|----|------|------|
| I29 | 求助卡系統 + Turbopack 模組解析修復 | ✅ 完成 |
| I30 | 求助卡按鈕與送出按鈕對齊修正 | ✅ 完成 |
| I31 | GitHub repo 建立 (browen0311/CounselorSim, private) | ✅ 完成 |
| I32 | Vercel Production 部署 (web-lake-two-21.vercel.app) | ✅ 完成 |

#### 📝 競賽提交清單（3/18 17:00 前）
- [x] 系統線上網址 → https://web-lake-two-21.vercel.app
- [x] GitHub repo → https://github.com/browen0311/CounselorSim
- [ ] 線上報名表填寫
- [ ] 簡報上傳（PPT/PDF）
- [ ] Demo 影片上傳
- [ ] 教師回饋文字（300 字）
- [ ] 參賽切結書

---

## 九、品質要求

1. **TypeScript 嚴格模式**：不使用 `any`，所有 props 定義 interface
2. **響應式設計**：所有頁面支援 mobile (375px) / tablet (768px) / desktop (1280px)
3. **無障礙**：按鈕有 aria-label、圖片有 alt、鍵盤可操作
4. **效能**：使用 `React.lazy` / dynamic import 延遲載入大元件
5. **語言**：所有 UI 文字使用繁體中文，語調參考 `brand-voice-spec.md`

---

## 十、Git 慣例

- **分支命名**: `feat/scenarios-page`, `feat/play-page`, `feat/guide-page`
- **Commit 格式**: `feat(scenarios): add scenario selection page`
- 每個功能頁面一個 PR
