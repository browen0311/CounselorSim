# 輔你同行 CounselorSim

> AI 輔導晤談演練系統 — 讓新手輔導教師在零風險環境中安心練習

專為臺灣國中小輔導教師與導師設計的 AI 模擬訓練平台。透過 7 大模組、54 個貼近教育現場的擬真情境，搭配動態反應引擎與結構化回饋報告，幫助教師提升晤談能力。

---

## 功能特色

- **7 大模組 × 54 個情境**：情緒危機、霸凌、家庭議題、拒學、性別議題、行為議題、人際成長
- **動態反應引擎**：4 個隱藏數值（信任、開放、情緒、危機）驅動個案即時反應
- **教練模式**：可開關的即時策略提示，像有督導在旁邊
- **結構化回饋報告**：6 大能力評量 + 關鍵時刻回顧 + 替代說法建議
- **進度追蹤**：練習紀錄存在瀏覽器，隨時回來繼續
- **延伸情境鏈**：基礎情境得分 ≥ 70 可解鎖延伸故事線
- **安全機制**：自傷偵測提供 1925 專線、倫理紅線提醒

---

## 畫面預覽

![首頁](screenshots/01_homepage.png)

![晤談對話](screenshots/02_dialogue.png)

![回饋報告](screenshots/03_feedback.png)

---

## 技術棧

| 層級 | 技術 |
|------|------|
| Framework | Next.js 16 (App Router) |
| UI | React 19 + TailwindCSS v4 + shadcn/ui |
| 狀態管理 | Zustand (localStorage 持久化) |
| AI | Vercel AI SDK + Google Gemini (`gemini-3-flash-preview`) |
| 動畫 | Motion (Framer Motion) |
| 圖表 | Recharts |
| 驗證 | Zod |
| 語言 | TypeScript 嚴格模式 |

---

## 快速開始

### 前置需求

- **Node.js** 18.17 以上
- **npm** 9 以上（或 pnpm / yarn）
- **Google AI Studio API Key**（取得方式見下方）

### 1. 安裝

```bash
git clone <repo-url>
cd CounselorSim/web   # ⚠️ 注意：要進入 web/ 子目錄，不是根目錄
npm install
```

### 2. 設定環境變數

```bash
cp .env.example .env.local
```

編輯 `.env.local`，填入你的 Gemini API Key：

```
GOOGLE_GENERATIVE_AI_API_KEY=你的_API_Key
```

> **取得 API Key**：前往 [Google AI Studio](https://aistudio.google.com/apikey) 建立一組 API Key。免費方案每分鐘 15 次請求，足夠開發測試使用。

### 3. 啟動開發伺服器

```bash
# 確認在 web/ 目錄下執行
cd C:\AITEST\CounselorSim\web
npm run dev
```

開啟瀏覽器 http://localhost:3000 即可使用。

### 4. 建置生產版本

```bash
npm run build
npm start
```

> **每日試用限制**：正式環境（`npm start`、Vercel）預設每位訪客每天只能完成 1～2 次演練，這是給公開示範站用的。自行架設、不想限制次數時，在 `.env.local` 或 Vercel 的環境變數加上 `TRIAL_LIMIT=off`。開發模式（`npm run dev`）與本地模型（`AI_PROVIDER=local`）本來就不限制。

---

## 部署到 Vercel

1. 在 [Vercel](https://vercel.com) 建立專案，連結 Git 倉庫
2. 在 Settings → Environment Variables 加入：
   - `GOOGLE_GENERATIVE_AI_API_KEY` = 你的 API Key
   - `TRIAL_LIMIT` = `off`（不想限制每日演練次數時才需要）
3. 部署會自動執行，完成後即可取得線上網址

> API routes 已設定 `maxDuration = 60`（秒），適用於 Vercel Pro 方案。免費方案上限為 10 秒，可能導致回饋報告生成超時。

---

## 專案結構

```
CounselorSim/
├── README.md                       # ← 本文件
├── COORDINATION.md                 # 多 Agent 協作總控
├── NEXT-PHASE.md                   # 下一階段開發建議書
├── design-system.md                # 設計系統規範
├── brand-voice-spec.md             # 品牌語調規範
│
├── docs/                           # 技術文件
│   ├── README.md                   # 開發者導覽索引
│   ├── Gemini_API_Developer_Guide.md
│   └── user_manual.md              # 使用者操作手冊
│
├── web/                            # Next.js Web App
│   ├── src/
│   │   ├── app/                    # 路由頁面
│   │   │   ├── page.tsx            #   / 首頁
│   │   │   ├── scenarios/          #   /scenarios 情境選擇
│   │   │   ├── play/[id]/          #   /play/[id] 演練頁
│   │   │   ├── guide/              #   /guide 使用指南
│   │   │   └── api/                #   API routes (chat, evaluate, feedback)
│   │   ├── components/             # UI 元件
│   │   │   ├── layout/             #   Header, Footer
│   │   │   ├── scenarios/          #   情境列表、篩選、統計
│   │   │   ├── play/               #   聊天、回饋、數值面板
│   │   │   └── ui/                 #   shadcn/ui 基礎元件
│   │   ├── data/                   # 靜態情境資料 (TypeScript)
│   │   ├── lib/gemini/             # Gemini client、prompt builders
│   │   ├── stores/                 # Zustand stores
│   │   ├── types/                  # TypeScript 型別定義
│   │   └── hooks/                  # React hooks
│   ├── .env.local                  # 環境變數（不入版控）
│   └── package.json
│
└── 開發資料/                        # 非程式碼文件
    ├── Custom_GPT_內容/             # 原始 GPT 提示詞與知識庫
    ├── 競賽材料/                    # 報名、簡報、測試計畫
    └── 參考資料/                    # 歷史文件
```

---

## 使用指南

### 演練流程

```
選擇情境 → 閱讀簡報 → 開始對話 → 查看回饋報告 → 重試或挑戰下一個
```

1. **選擇情境**：在 `/scenarios` 頁面瀏覽 5 大模組，可按難度或完成狀態篩選
2. **閱讀簡報**：了解個案背景、轉介來源、已知資訊
3. **開始對話**：與 AI 扮演的虛擬個案互動，系統即時評估你的回應
4. **查看回饋**：結束後獲得 6 大能力評量、關鍵時刻回顧、改進建議

### 教練模式

在簡報頁面可開啟「教練模式」，每回合會額外顯示策略提示。建議新手開啟，有經驗者關閉挑戰。

### 隱藏數值系統

| 數值 | 說明 |
|------|------|
| 信任值 | 個案對你的信任程度，回應越真誠越高 |
| 開放值 | 個案願意透露內心想法的程度 |
| 情緒值 | 個案情緒穩定程度，50 為中性 |
| 危機值 | 危機風險程度，越高越危險 |

### 延伸情境

基礎情境得分 ≥ 70 時，會自動解鎖對應的延伸情境（如 A-1 → A-1b），延續同一個案的故事線。

---

## API 說明

| 端點 | 方法 | 用途 |
|------|------|------|
| `/api/evaluate` | POST | 評估使用者回應，計算數值變化 |
| `/api/chat` | POST | 生成個案角色回應（Streaming） |
| `/api/feedback` | POST | 生成結構化回饋報告 |

詳細 API 合約見 `COORDINATION.md` 第五節。

---

## 開發指南

### 新增情境

1. 在 `web/src/data/scenarios/` 對應的模組檔案中新增 `Scenario` 物件
2. 在 `web/src/data/modules.ts` 的對應模組 `scenarios` 陣列加入新 ID
3. 確保型別符合 `web/src/types/scenario.ts` 的 `Scenario` interface

### AI Agent 協作

本專案使用三個 AI Agent 協同開發：

| Agent | 負責範圍 | 指令文件 |
|-------|---------|---------|
| Claude Code | 架構、整合、共用檔案 | `CLAUDE.md` |
| Gemini CLI | `/scenarios`、`/guide` 頁面 | `.gemini/GEMINI.md` |
| Codex | `/play/[id]` 頁面 | `codex.md` |

共用檔案（stores、types、lib、layout）由 Claude 管理，避免衝突。

---

## AI 工具使用聲明

本專案開發過程中使用了以下人工智慧工具，依競賽規定揭露如下：

| 用途 | AI 工具 | 應用範圍 |
|------|---------|----------|
| 程式碼撰寫 | **Claude Code**（Anthropic） | 系統架構設計、核心程式碼開發、整合與除錯 |
| 程式碼撰寫 | **Gemini CLI / Codex**（Google / OpenAI） | 部分頁面元件開發（scenarios、play 頁面） |
| 圖片生成 | **Gemini Nano Banana Pro**（Google, `gemini-3-pro-image-preview`） | 角色插圖、場景圖、模組封面等視覺素材 |
| 晤談模擬引擎 | **Gemini API**（Google, `gemini-3-flash-preview`） | 即時角色扮演對話、回饋評估、輔導建議生成 |

所有 AI 生成之程式碼與內容均經人工審核與調整，確保符合輔導專業與教育情境需求。

---

## 授權

本專案為「我是AI創課師」競賽參賽作品。
