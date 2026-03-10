# 輔你同行 CounselorSim — 開發日誌

> 最後更新：2026-03-10
> 專案狀態：**功能完成，待部署上線**
> 競賽截止：2026-03-18 17:00

---

## 快速上手（給未來的自己 / AI Agent）

### 1. 專案是什麼？
AI 輔導晤談模擬演練系統，參加「我是AI創課師」競賽。讓國中小輔導老師跟 AI 虛擬個案練習晤談，練完給回饋報告。

### 2. 技術棧
- **前端**: Next.js 16 (App Router) + React 19 + TailwindCSS v4 + shadcn/ui
- **狀態**: Zustand (session-store + progress-store)
- **AI**: Vercel AI SDK (`ai` + `@ai-sdk/google`) → Google Gemini `gemini-3-flash-preview`
- **語言**: TypeScript strict mode，全繁體中文 UI

### 3. 怎麼跑
```bash
cd web
cp .env.example .env.local  # 填入 GOOGLE_GENERATIVE_AI_API_KEY
npm install
npm run dev                  # localhost:3000
npm run build                # 生產建置（~2.3s）
```

### 4. 關鍵路徑
| 路徑 | 用途 | 狀態 |
|------|------|------|
| `/` | 首頁 Landing Page | ✅ |
| `/scenarios` | 情境選擇（6 模組、36 情境） | ✅ |
| `/play/[id]` | 統一演練頁（briefing→chat→feedback） | ✅ |
| `/guide` | 使用指南 | ✅ |
| `/api/evaluate` | 評估使用者回應（ActionTag + 數值變化） | ✅ |
| `/api/chat` | 角色扮演 streaming 回應 | ✅ |
| `/api/feedback` | 生成回饋報告 | ✅ |

### 5. 核心架構
```
使用者輸入 → /api/evaluate → 隱藏數值變化(trust/openness/emotion/crisis)
          → /api/chat → Gemini 角色扮演回應（streaming）
          → 結束 → /api/feedback → 六大能力回饋報告
```

---

## 開發時間線

### Phase 1 (2026-02 初) — 基礎建設
- Gemini CLI 負責 /scenarios 和 /guide 頁面
- Codex 負責 /play/[id] 頁面（briefing + chat + feedback）
- Claude 負責架構設計、API routes、型別定義、狀態管理
- 五大模組 A-E，各 6 情境（3 基礎 + 3 延伸）= 30 情境

### Phase 2 (2026-02 中) — 整合打磨
- 首頁導航串接、端對端流程測試
- UI 精緻化（hover 動畫、空狀態、回合警告、離開確認）
- API 統一錯誤格式、Vercel 部署配置

### Phase 3.5 (2026-03-03) — Content Filter 危機 + Module F
- **重大問題**：Google Gemini 的 PROHIBITED_CONTENT 封鎖自傷/自殺相關 prompt
- **解法**：三份 prompt builder 全部改寫為 content-filter-safe 版本
  - `evaluator.ts` — 移除情境描述，只保留規則 ID + 數值 delta
  - `character.ts` — 移除人格描述，改用數值驅動行為
  - `feedback.ts` — 用 trainingAbilities 替代 coreChallenges
  - `sanitize.ts` — 32+ 敏感詞替換規則
  - `client.ts` — COUNSELOR_SYSTEM_INSTRUCTION 教育上下文前綴
- **結果**：36/36 情境全部通過內容過濾測試
- 新增 Module F「日常行為與生活適應」（6 情境）→ 總計 36 情境
- 新增 ActionTag 輔導行為分類（15 種）
- AI 圖片生成系統（29 張圖，warm_anime 風格）

### Phase 4 (2026-03-03 ~ 03-10) — 部署 + 競賽準備
- Vercel 部署配置（vercel.json, maxDuration: 60s）
- API Rate Limiting（in-memory IP 追蹤）
- PWA manifest + 安全 headers + OG metadata
- 簡報初版 21 頁 PPTX

### Phase 4.5 (2026-03-10) — 改版衝刺
- PWA 圖示生成（192/512/180px PNG + SVG favicon）
- 首頁大改版（hero 背景圖、統計列、模組圖片卡、安全信任區塊）
- 全站數字修正（15→36 情境、五大→六大模組、Module F 色碼）
- Feedback 報告列印/PDF 匯出功能
- 端對端抽測通過（A-1/C-1/F-1）

---

## 已知問題 & 注意事項

### Content Filter（最重要！）
- Gemini 對自傷/自殺主題非常敏感，**不要在 prompt 中直接描述自傷行為細節**
- 所有 prompt 都經過 `sanitize.ts` 過濾，例如「割痕」→「痕跡」
- 如果未來加新情境，務必先用 `/api/debug` 測試是否觸發 PROHIBITED_CONTENT
- 測試指令：`curl POST /api/debug` 可一次測所有情境

### Zod Schema
- `/api/evaluate` 的 messages 需要 `id` + `timestamp` 欄位，不只是 `role` + `content`
- 測試 API 時務必包含完整欄位，否則會 400

### Windows 開發環境
- PowerShell 處理含中文的 JSON 有編碼問題 → 用 Node.js scripts 測試 API
- `sharp` 已安裝（Next.js 依賴），可用於圖片處理
- 根目錄和 web/ 各有一個 `package-lock.json`，Turbopack 會警告

### 資料結構
- 情境資料是靜態 TypeScript，不需要 DB
- 使用者進度存在 localStorage（`progress-store`）
- 每個模組 6 情境（3 基礎 + 3 延伸），延伸需基礎分數 ≥70 解鎖

---

## 多 Agent 協作筆記

本專案由 3 個 AI Agent 分工開發：

| Agent | 職責 | 指令文件 | 碰的檔案 |
|-------|------|---------|---------|
| **Claude Code** | 架構師/PM/整合 | `CLAUDE.md` | 共用檔案、API、stores、types、lib |
| **Gemini CLI** | 前端 A（展示頁） | `.gemini/GEMINI.md` | app/scenarios/, app/guide/, components/scenarios/ |
| **Codex** | 前端 B（互動頁） | `codex.md` | app/play/, components/play/ |

- 共用檔案修改一律由 Claude 協調，避免衝突
- 任務分配見 `COORDINATION.md`
- 各 Agent 的任務清單分別在 `TASK-GEMINI.md` 和 `TASK-CODEX.md`

---

## 競賽剩餘待辦（全部是人工項目）

- [ ] `vercel env add GOOGLE_GENERATIVE_AI_API_KEY` 完成實際部署
- [ ] 邀請 1-2 位教師試用，收集 300 字回饋
- [ ] 錄製 3-5 分鐘 Demo 影片
- [ ] 簡報定稿（填入截圖 + 個人資料）
- [ ] 線上報名表 + 切結書 + 所有材料上傳（3/18 17:00 前）

---

## 檔案地圖

```
CounselorSim/
├── CLAUDE.md              ← Claude 的指令（你在看的這個 Agent 的設定）
├── COORDINATION.md        ← 多 Agent 協作總控（任務清單 + 架構圖）
├── DEVLOG.md              ← 本文件（開發日誌）
├── codex.md               ← Codex Agent 指令
├── .gemini/GEMINI.md      ← Gemini CLI Agent 指令
├── design-system.md       ← 視覺設計規範（色碼、元件樣式）
├── brand-voice-spec.md    ← 品牌語調規範
├── docs/
│   ├── README.md          ← 文件索引
│   ├── PRD-phase4.md      ← Phase 4 產品需求文件
│   └── Gemini_API_*.md    ← Gemini API 參考
├── scripts/image-gen/     ← AI 圖片生成腳本
├── 開發資料/               ← 競賽材料、原始 GPT 內容、參考資料
└── web/                   ← Next.js App（主程式碼）
    ├── src/app/           ← 路由頁面 + API routes
    ├── src/components/    ← UI 元件（layout/ scenarios/ play/ ui/）
    ├── src/data/          ← 靜態情境資料（TypeScript）
    ├── src/lib/gemini/    ← Gemini prompt builders + sanitize
    ├── src/stores/        ← Zustand 狀態管理
    ├── src/types/         ← TypeScript 型別定義
    ├── src/hooks/         ← React hooks
    └── public/images/     ← AI 生成圖片（characters/scenes/modules/ui）
```
