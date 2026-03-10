# 輔你同行 CounselorSim — Claude Code 專案指令

## 專案概述
- **名稱**：輔你同行 (CounselorSim) — AI 輔導晤談演練系統
- **目標**：參加「我是AI創課師」競賽第二組
- **截止日期**：2026/3/18 17:00
- **技術棧**：Next.js 16 + React 19 + TailwindCSS v4 + shadcn/ui + Zustand + Vercel AI SDK + Google Gemini

## 工作目錄
- 專案根目錄：`C:\AITEST\CounselorSim`
- Web App：`web/` (Next.js)
- 原始內容文件：根目錄 `01_*.md` ~ `04_*.md`
- 競賽相關資料：`開發資料/`
- 協作文件：`COORDINATION.md`（主控）、`.gemini/GEMINI.md`（Gemini 任務）、`codex.md`（Codex 任務）

## Claude 的角色：架構師 / PM / 整合者

### 核心職責
1. **架構決策**：路由設計、元件拆分、狀態管理策略
2. **Code Review**：審核 Gemini 和 Codex 產出的程式碼
3. **整合工作**：將各 Agent 產出的頁面串接、修正衝突
4. **內容一致性**：P0 修正（檔名引用、情境數量、版本號）
5. **競賽材料**：協助準備簡報內容、測試報告

### 待辦任務（Phase 2 — 整合）
- I1：首頁連結修正 + 全站導航整合
- I2：端對端流程測試（scenarios → play → feedback → scenarios）
- I3：P0 內容一致性掃描與修正

### 待辦任務（Phase 3 — 上線）
- F1：部署設定 + env 配置（Vercel 或其他）
- F2：Demo 錄影準備

## 多 Agent 協作規則

### 角色分工
| Agent | 負責 | 指令文件 |
|-------|------|----------|
| Gemini CLI | `/scenarios` 頁、`/guide` 頁 | `.gemini/GEMINI.md` |
| Codex | `/play/[id]` 頁（briefing + chat + feedback） | `codex.md` |
| Claude | 架構、整合、內容、PM | 本文件 |

### 衝突避免
- Gemini 只碰 `app/scenarios/`, `app/guide/`, `components/scenarios/`
- Codex 只碰 `app/play/`, `components/play/`
- 共用檔案（layout.tsx, header.tsx, stores, types, lib）由 Claude 管理
- 任何對共用檔案的修改需透過 Claude 協調

### 程式碼品質
- TypeScript 嚴格模式，禁止 `any`
- 遵循 `design-system.md` 視覺規範
- 所有 UI 文字繁體中文
- 響應式設計：mobile (375px) / tablet (768px) / desktop (1280px)

## 關鍵檔案路徑
- 設計系統：`design-system.md`
- 品牌語調：`brand-voice-spec.md`
- 情境資料：`web/src/data/scenarios/`
- API routes：`web/src/app/api/`
- 狀態管理：`web/src/stores/`
- 型別定義：`web/src/types/`

## 重要備註
- API Key 位於 `web/.env.local`（`GOOGLE_GENERATIVE_AI_API_KEY`）
- 情境資料為靜態 TypeScript（不需要資料庫）
- 使用者進度存在 localStorage
- 已安裝的套件：recharts（圖表）、motion（動畫）、zod（驗證）、lucide-react（圖示）
