# 「輔你同行｜CounselorSim」Web App 設計系統規格

> **版本**：v1.0
> **開發框架**：Next.js + shadcn/ui + TailwindCSS v4
> **設計理念**：溫暖、專業、安全感。旨在為教師提供一個零壓力的練習環境。

---

# ══════════════════════════════════════
# 一、色彩系統 (Color System)
# ══════════════════════════════════════

## 1.1 核心品牌色
| 類型 | 色名 | Hex Code | 用途 |
|------|------|----------|------|
| **Primary** | Trust Teal | `#0D9488` | 主按鈕、導覽列、品牌識別 (Teal 600) |
| **Secondary** | Calm Slate | `#475569` | 次要按鈕、邊框、圖示 (Slate 600) |
| **Accent** | Sunlight Gold | `#F59E0B` | 提醒、亮點、成就勳章 (Amber 500) |
| **Destructive** | Crisis Red | `#EF4444` | 警告、錯誤、危險操作 (Red 500) |

## 1.2 模組代表色 (Module Colors)
| 模組 | 主題 | Hex Code | Tailwind Class |
|------|------|----------|----------------|
| **Module A** | 情緒危機與自我傷害 | `#EF4444` | `bg-red-500` |
| **Module B** | 霸凌與人際衝突 | `#F97316` | `bg-orange-500` |
| **Module C** | 家庭議題 | `#22C55E` | `bg-green-500` |
| **Module D** | 拒學與適應困難 | `#0EA5E9` | `bg-sky-500` |
| **Module E** | 性別議題與多元性別 | `#A855F7` | `bg-purple-500` |

## 1.3 表面與文字色 (Surface & Text)
- **Background**: `#F8FAFC` (Slate 50)
- **Card/Surface**: `#FFFFFF` (White)
- **Text (Base)**: `#1E293B` (Slate 900)
- **Text (Muted)**: `#64748B` (Slate 500)
- **Border**: `#E2E8F0` (Slate 200)

---

# ══════════════════════════════════════
# 二、字型與間距 (Typography & Spacing)
# ══════════════════════════════════════

## 2.1 字型選擇
- **中文字型**: `Noto Sans TC`, `Microsoft JhengHei`, sans-serif
- **英文字型**: `Inter`, system-ui, sans-serif
- **程式碼字型**: `JetBrains Mono`, `Fira Code`

## 2.2 字體大小
- **H1**: 2.25rem (36px) / Bold
- **H2**: 1.875rem (30px) / SemiBold
- **H3**: 1.5rem (24px) / SemiBold
- **Body (Large)**: 1.125rem (18px)
- **Body (Base)**: 1rem (16px)
- **Caption**: 0.875rem (14px)

## 2.3 間距系統
採用 **4px 基數** 格線系統。
- `space-1`: 4px
- `space-2`: 8px
- `space-4`: 16px (常用間距)
- `space-6`: 24px
- `space-8`: 32px (區塊間距)

---

# ══════════════════════════════════════
# 三、元件樣式 (Component Styles)
# ══════════════════════════════════════

## 3.1 按鈕 (Buttons)
- **Primary**: `bg-teal-600 text-white rounded-md hover:bg-teal-700 shadow-sm`
- **Secondary**: `bg-slate-100 text-slate-900 rounded-md hover:bg-slate-200 border border-slate-200`
- **Ghost**: `text-slate-600 hover:bg-slate-100 rounded-md`
- **Danger**: `bg-red-50 text-red-600 border border-red-200 hover:bg-red-100`

## 3.2 聊天氣泡 (Chat Bubbles)
- **個案角色**: 
  - 背景: `#FFFFFF` (White)
  - 邊框: `border-slate-200`
  - 文字: `text-slate-900`
  - 位置: 左側，附頭像（圓形，模組色背景）
- **使用者 (輔導老師)**: 
  - 背景: `#0D9488` (Teal 600)
  - 文字: `text-white`
  - 位置: 右側，無頭像或簡單圖示

## 3.3 非語言描述 (Italics Block)
- **樣式**: `italic text-slate-500 bg-slate-50/50 px-3 py-1 rounded border-l-2 border-slate-300 my-2 text-sm`

## 3.4 教練提示區塊 (Coach Hint)
- **樣式**: `bg-amber-50 border-2 border-amber-200 p-4 rounded-xl shadow-sm my-4`
- **標題**: `🎯 教練提示` (Text Amber 700, Bold)

## 3.5 數值儀表板 (Hidden Values Dashboard)
- **樣式**: 橫向進度條，帶有微縮圖示。
- **色彩**: 
  - 信任值: 綠色
  - 情緒強度: 橙色
  - 危機指數: 紅色 (閃爍效果若 > 80)

---

# ══════════════════════════════════════
# 四、5 頁 Wireframe 說明
# ══════════════════════════════════════

## 4.1 首頁 (Home)
- **頂部**: 產品 Logo (輔你同行) 與「我的進度」摘要。
- **主視覺**: 歡迎語與簡單的系統介紹。
- **下方**: 五大模組卡片橫向排列或網格排列，展示模組名稱、圖示、以及完成度 (例如: 1/3)。
- **頁尾**: 快速連結（教師指南、免責聲明）。

## 4.2 情境選擇頁 (Scenario Selection)
- **麵包屑**: 首頁 > [模組名稱]
- **內容**: 列出該模組下所有 15 個情境的列表卡片。
- **卡片資訊**: 
  - 編號 (如 A-1)
  - 名稱 (手臂上的割痕)
  - 難度星等 (⭐)
  - 狀態標籤 (已解鎖、新、已完成分數)
- **互動**: 點擊卡片進入「情境簡報」。

## 4.3 情境簡報頁 (Briefing)
- **主體**: 位於中央的卡片容器。
- **標題**: `📋 情境簡報 - A-1 手臂上的割痕`
- **結構**: 上方為個案基本資料表，下方為一段情境描述文字。
- **底部**: 
  - `[開始演練]` 按鈕 (Teal)
  - `[開啟教練模式]` 切換開關 (預設為 ON)
  - `[返回]` 按鈕

## 4.4 對話頁面 (Roleplay Console)
- **左側欄**: 常駐個案基本資訊、目前回合數、以及隱藏數值的趨勢小圖表（督導模式）。
- **中央區**: 聊天視窗，氣泡式對話。
- **下方輸入框**: 
  - 支援文字輸入。
  - 側邊有「/指令」快捷選單按鈕。
- **浮動元件**: 「🎯 教練提示」會出現在最新對話下方（若開啟）。
- **頂部工具列**: `[暫停]`、`[結束演練]` 按鈕。

## 4.5 回饋報告頁 (Feedback Report)
- **標題**: `📊 輔導演練回饋報告`
- **內容分區**:
  - **評分向度**: 圓形雷達圖或條形圖展示六大能力。
  - **關鍵時刻**: 捲軸式橫向卡片，對照「你的回應」與「個案反應」。
  - **知識補給**: 點擊可展開的側邊抽屜或卡片。
  - **數值曲線**: 完整的信任/情緒變化折線圖。
- **底部操作**: 
  - `[再試一次]` (Secondary)
  - `[挑戰下一情境]` (Primary)
  - `[返回主選單]` (Ghost)
