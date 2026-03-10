# 輔你同行 (CounselorSim) — 專案文件導覽

> 最後更新：2026-03-02

## 專案目錄結構

```
CounselorSim/
├── CLAUDE.md                    # Claude Code 指令（架構師/PM）
├── COORDINATION.md              # 多 Agent 協作總控文件
├── codex.md                     # Codex 指令（/play 頁面）
├── .gemini/GEMINI.md            # Gemini CLI 指令（/scenarios, /guide）
├── design-system.md             # 設計系統（色彩、字型、元件樣式）
├── brand-voice-spec.md          # 品牌語調規範
│
├── docs/                        # 技術文件
│   ├── README.md                # ← 本文件（導覽索引）
│   └── Gemini_API_Developer_Guide.md  # Gemini API 開發備忘錄
│
├── web/                         # Next.js Web App
│   ├── src/app/                 # 路由頁面
│   ├── src/components/          # UI 元件
│   ├── src/data/                # 情境資料（靜態 TS）
│   ├── src/lib/                 # 工具函式、Gemini client
│   ├── src/stores/              # Zustand 狀態管理
│   ├── src/types/               # TypeScript 型別
│   └── src/hooks/               # React Hooks
│
└── 開發資料/                     # 非程式碼文件
    ├── Custom_GPT_內容/          # ChatGPT Custom GPT 原始檔案
    │   ├── 01_主系統提示詞.md
    │   ├── 02_模組[A-E]_*.md    # 五大情境模組設定
    │   ├── 03_回饋報告模板與評量標準.md
    │   ├── 03_輔導專業知識庫.md
    │   ├── 04_Custom_GPT_配置說明.md
    │   └── 04_教師快速入門指南.md
    │
    ├── 競賽材料/                  # 報名、簡報、測試相關
    │   ├── 10_報名資料準備.md
    │   ├── 11_參賽簡報大綱.md
    │   ├── 13_測試計畫.md
    │   ├── 14_教師回饋單.md
    │   ├── 競賽優化建議_GPT5.3.md
    │   ├── 簡報第19頁_實測數據*.md
    │   └── 【我是AI創課師競賽】簡章-V2.pdf
    │
    └── 參考資料/                  # 舊版/歷史文件
        ├── design-spec.md        # 舊版 UI/UX 規格（GPT 文字介面用）
        ├── deployment-report.md  # 部署報告
        ├── 輔你同行_系統提示詞初版.md  # 最初版本提示詞
        └── 要求.txt              # 原始需求文件
```

## AI Agent 角色分工

| Agent | 角色 | 指令文件 | 負責頁面 |
|-------|------|----------|----------|
| **Claude Code** | 架構師 / PM | `CLAUDE.md` | 整合、Code Review、共用檔案 |
| **Gemini CLI** | 前端工程師 A | `.gemini/GEMINI.md` | `/scenarios`、`/guide` |
| **Codex** | 前端工程師 B | `codex.md` | `/play/[id]` |

協作主控文件：`COORDINATION.md`

## 技術文件

- **[Gemini API 開發備忘錄](Gemini_API_Developer_Guide.md)** — 模型列表、SDK 用法、定價、遷移指南（2026-02 更新）

## 技術棧

- Next.js 16 + React 19 + TailwindCSS v4 + shadcn/ui
- Zustand (狀態管理) + Vercel AI SDK + Google Gemini (`gemini-3-flash-preview`)
- TypeScript 嚴格模式
