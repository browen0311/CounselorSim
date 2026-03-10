# 輔你同行 CounselorSim — 下一階段開發建議書

> **撰寫日期**：2026-03-03
> **截止日期**：2026-03-18 17:00（剩餘 15 天）
> **撰寫者**：Claude（架構師 / PM）
> **目的**：總結當前開發成果、盤點架構狀態、列出競賽前必做與加分項目

---

## 一、當前開發成果總覽

### 已完成任務一覽（共 19 項）

| Agent | Phase 1 | Phase 2 | Phase 3 | 合計 |
|-------|---------|---------|---------|------|
| Gemini CLI | G1, G2 (2) | G3, G4, G5 (3) | — | **5** |
| Codex | C1, C2, C3 (3) | C4, C5, C6, C7 (4) | C8, C9, C10, C11 (4) | **11** |
| Claude | — | I1, I5, I6, I7, I8, I9, I10 (7) | — | **7** |
| **合計** | **5** | **14** | **4** | **23** |

### 頁面完成度

| 路由 | 狀態 | 品質 |
|------|------|------|
| `/` 首頁 | ✅ 完成 | 真實模組資料 + 三步驟引導 + CTA |
| `/scenarios` 情境選擇 | ✅ 完成 | 統計摘要 + 三維篩選 + hover 動畫 + 空狀態 |
| `/play/[id]` 統一演練頁 | ✅ 完成 | briefing / chat / feedback 完整流程 |
| `/guide` 使用指南 | ✅ 完成 | 四步驟 + 模組簡介 + FAQ × 6 |
| API `/api/chat` | ✅ 完成 | Streaming + 統一錯誤格式 |
| API `/api/evaluate` | ✅ 完成 | Zod 驗證 + 統一錯誤格式 |
| API `/api/feedback` | ✅ 完成 | Zod 驗證 + 統一錯誤格式 |

### 架構健康度

| 指標 | 狀態 |
|------|------|
| TypeScript 嚴格模式 | ✅ 無 `any` |
| Build 通過 | ✅ 零錯誤 |
| 繁體中文 UI | ✅ 100% |
| 響應式設計 | ✅ mobile / tablet / desktop |
| 無障礙 | ✅ ARIA labels, role, aria-live |
| 錯誤處理 | ✅ 分類錯誤 + 重試機制 |
| 模型版本 | ✅ 統一 gemini-3-flash-preview |
| 安全機制 | ✅ safety_alert / ethics_warning |

---

## 二、架構檢討

### 做得好的地方

1. **多 Agent 分工清晰**：三個 Agent 沒有任何衝突，歸功於嚴格的檔案邊界規則
2. **共用檔案集中管理**：stores / types / lib 由 Claude 管控，所有跨 Agent 修改都有 review
3. **型別系統完整**：scenario.ts / chat.ts / values.ts / feedback.ts 四大型別涵蓋所有資料流
4. **API 合約穩定**：三個 API route 在 Phase 1 就定義好，之後只改錯誤格式，沒動核心邏輯
5. **漸進式品質提升**：Phase 1 功能完成 → Phase 2 體驗優化 → Phase 3 精緻化

### 需要注意的技術債

| 項目 | 風險 | 建議處理時機 |
|------|------|-------------|
| API 無 Rate Limiting | 🔴 高（可能吃光 Gemini 配額） | 部署前必做 |
| `play-container.tsx` 引用不存在的 `paused` status | 🟡 低（永遠不會 match，不影響功能） | 可忽略 |
| Console.error 留在程式碼中（11 處） | 🟢 極低（正常 error logging） | 正式版可考慮換 logging service |
| Streaming parser 手動解析 Vercel AI SDK 格式 | 🟡 中（如果 SDK 改格式會壞） | 後續版本可改用 SDK 內建 client |
| `getScenario` 是 async 但實際是同步查 Map | 🟢 極低（不影響功能） | 可忽略 |

---

## 三、競賽前必做項目（🔴 Critical Path）

> **評審標準**：實踐成效 30% + 創意性 30% + 完成度及可推廣性 40% + 加分 13 分

### 3.1 簡報大綱需要更新

**問題**：`11_參賽簡報大綱.md` 仍描述舊架構（ChatGPT Custom GPT），例如：
- 第 3 頁：「一套可直接使用的 ChatGPT Custom GPT」
- 第 16 頁：「ChatGPT Custom GPT」技術架構
- 第 18 頁：「零程式碼門檻」「複製貼上即可部署」

**實際情況**：系統現在是 Next.js Web App + Gemini API，需要 Vercel 部署。

**建議**：重寫簡報中的以下頁面：
- 第 3 頁：改為「獨立 Web App，教師掃碼即可使用」
- 第 16 頁：更新技術架構圖（Next.js + Gemini + Vercel AI SDK）
- 第 18 頁：改為「提供線上網址，手機電腦皆可直接使用」

### 3.2 Vercel 實際部署

| 步驟 | 說明 | 預估時間 |
|------|------|----------|
| 1 | `vercel login` + link project | 5 分鐘 |
| 2 | 設定 env variable: `GOOGLE_GENERATIVE_AI_API_KEY` | 2 分鐘 |
| 3 | `vercel --prod` 或 GitHub push auto-deploy | 5 分鐘 |
| 4 | 驗證所有頁面 + API 正常 | 15 分鐘 |
| 5 | 綁定自訂 domain（可選） | 10 分鐘 |

### 3.3 API Rate Limiting（保護配額）

部署後如果 Gemini API 被濫用，可能直接影響 Demo。建議用最輕量方案：

```typescript
// web/src/lib/rate-limit.ts
// 使用 in-memory Map（Vercel Serverless 重啟會重置，但夠用）
const requests = new Map<string, number[]>()

export function checkRateLimit(ip: string, maxRequests = 30, windowMs = 60000): boolean {
  const now = Date.now()
  const timestamps = requests.get(ip)?.filter(t => t > now - windowMs) ?? []
  if (timestamps.length >= maxRequests) return false
  timestamps.push(now)
  requests.set(ip, timestamps)
  return true
}
```

不需要安裝 Redis / Upstash，in-memory 對小型專案足夠。

### 3.4 Demo 錄影 / 截圖

**必要截圖**（供簡報第 17 頁）：
1. 首頁 Landing Page
2. 情境選擇頁（含統計摘要 + 篩選）
3. Briefing 頁面（含安全議題標籤 + 歷史成績）
4. Chat 互動（含非語言描述 + 教練提示 + 數值變化）
5. 回合警告橫幅（最後 2 回合）
6. Feedback 報告（維度分數 + 關鍵時刻 + 折線圖）
7. 使用指南頁

**建議做法**：
- Desktop + Mobile 各一組截圖
- 操作錄影 3-5 分鐘，走完一次完整流程

---

## 四、加分項目建議

### 4.1 對應評審加分標準

| 加分項 | 分數 | 當前狀態 | 建議 |
|--------|------|----------|------|
| 技術應用深度 | 3 分 | ✅ 已有（動態數值引擎 + Streaming + if-then 規則） | 在簡報第 16 頁呈現 |
| 功能性 | 3 分 | ✅ 已有（完整流程可運作） | Demo 展示 |
| 解決方案可行性 | 3 分 | ✅ 已有（Web App 可直接使用） | 提供線上網址 |
| 特定學習對象設計 | 2 分 | ✅ 已有（國中小輔導教師） | 在簡報第 2、6 頁強調 |
| 已成為教師參考資源 | 2 分 | ⚠️ 需要教師回饋 | **找 1-2 位教師試用並取得回饋** |

### 4.2 高投資報酬率的功能增強

| 功能 | 開發時間 | 競賽影響 | 說明 |
|------|----------|----------|------|
| Open Graph 元資料 | 30 分鐘 | 中 | 分享連結時顯示漂亮預覽 |
| `/play/[id]` 動態 metadata | 20 分鐘 | 低 | SEO，但競賽不太看這個 |
| 安全 headers (next.config) | 15 分鐘 | 低 | 專業度加分 |
| PWA manifest | 1 小時 | 中 | 「安裝到手機桌面」是亮點 |
| Feedback 匯出 PDF | 3-4 小時 | 高 | 教師實際需求，可推廣性加分 |
| 使用數據 dashboard | 4-6 小時 | 高 | 如有教師試用數據，展示「已被使用」 |

---

## 五、建議時程表（3/3 — 3/18）

| 日期 | 任務 | 負責 |
|------|------|------|
| 3/3-3/5 | Vercel 部署 + Rate Limiting + 基本 metadata | Claude |
| 3/5-3/8 | 找教師試用 + 收集回饋 | 人工 |
| 3/8-3/10 | 更新簡報大綱（舊 GPT → 新 Web App） | Claude / 人工 |
| 3/10-3/12 | 截圖 + Demo 錄影 | 人工 |
| 3/12-3/15 | 簡報製作（根據更新後大綱） | 人工 |
| 3/15-3/17 | Bug fix + 最終測試 | All Agents |
| 3/17 | 提交前最終檢查 | Claude |
| **3/18 17:00** | **提交截止** | — |

---

## 六、可分配給其他 Agent 的後續工作

### Gemini CLI（如有空）
- G6：首頁 SEO metadata 強化（Open Graph, Twitter Card）
- G7：使用指南頁增加「快速入門影片」placeholder 區塊

### Codex（如有空）
- C12：Feedback 報告列印優化（`@media print` CSS）
- C13：Chat 輸入字數限制 + 計數器

### Claude
- I11：競賽簡報大綱更新
- I12：Vercel 部署 + Rate Limiting
- I13：安全 headers + next.config 強化

---

## 七、總結

**專案完成度：90%+**

核心功能（選擇 → 簡報 → 對話 → 回饋）已完整實作且品質優良。三個 Agent 協作產出 23 個任務，build 全部通過，無衝突。

**競賽勝出關鍵不在技術，在於呈現**：
1. 簡報要更新成新架構描述
2. 需要至少 1 位教師的試用回饋（加分項 2 分）
3. Demo 錄影要展示完整流程
4. 提供可直接訪問的線上網址

剩餘 15 天，時間充裕。建議優先處理部署和簡報更新，技術面已經足夠扎實。

---

*此文件由 Claude Code 於 2026-03-03 自動生成，基於完整程式碼審計與競賽材料分析。*
