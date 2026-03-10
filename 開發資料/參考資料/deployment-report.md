# 輔你同行 Web App - Vercel 部署報告

日期: 2026-03-02
任務: TASK 1a695c71

## 1) 盤點與驗證

### Build / Start scripts
- `web/package.json` 已確認：
  - `build`: `next build`
  - `start`: `next start`
  - `dev`: `next dev`
- 判定：符合 Next.js 在 Vercel 的標準部署流程。

### Next.js production 設定
- `web/next.config.ts` 目前為預設空設定（無不相容 production 的設定）。
- 判定：可部署；暫無額外 production blocker。

### 環境變數需求
- 程式碼掃描（排除 `node_modules`、`.next`）僅發現一個 runtime env 依賴：
  - `GOOGLE_GENERATIVE_AI_API_KEY`（`web/src/lib/gemini/client.ts`）
- 目前未發現其他 `process.env` / `NEXT_PUBLIC_*` 依賴。
- 判定：目前唯一必要 env 為 `GOOGLE_GENERATIVE_AI_API_KEY`。

## 2) Vercel 配置

### 本次新增與調整
- 新增 `web/vercel.json`：
  - `buildCommand: "npm run build"`
  - 為三個 API route 設定 `maxDuration: 60`
- 在三個 API route 明確加上：
  - `export const runtime = 'nodejs'`
  - `export const maxDuration = 60`

調整檔案：
- `web/vercel.json`
- `web/src/app/api/chat/route.ts`
- `web/src/app/api/evaluate/route.ts`
- `web/src/app/api/feedback/route.ts`

### API Routes 與 Serverless
- `npm run build` 輸出顯示：
  - `ƒ /api/chat`
  - `ƒ /api/evaluate`
  - `ƒ /api/feedback`
- 判定：三個 API route 皆會以動態 server function 形式執行，符合 Vercel serverless 運作預期。

## 3) 測試部署

### Build 驗證
- 已在 `web/` 目錄再次執行 `npm run build`，成功（無錯誤）。

### Vercel CLI / 實際部署嘗試
- `npx vercel --version`：成功（CLI 可執行）。
- `npx vercel --prod --yes`：失敗，原因為 Vercel 認證缺失/無效。
- `npx vercel whoami`：`No existing credentials found`。

結論：
- 專案目前為「可部署狀態」。
- 尚未取得部署 URL（需先完成 Vercel 登入或提供有效 token）。

## 4) 風險評估與建議

### 風險 A: Gemini API 冷啟動與 serverless 首次延遲
- 現象：首次請求可能因 serverless cold start 增加延遲。
- 影響：`/api/chat` 首次回應時間偏長。
- 建議：
  - 監控 p95/p99 latency。
  - 在可行時使用區域與使用者接近的部署區域。

### 風險 B: Streaming / 長回應 timeout
- 現象：`/api/chat` 使用 streaming、`/api/feedback` 使用較長文本生成，易受函式時限影響。
- 本次處理：三個 API route 已顯式設定 `maxDuration = 60`。
- 建議：
  - 若實際 p95 接近 60 秒，升級方案或調整計算模式，再提升時限。
  - 對前端加入 timeout / retry / fallback UX。

### 風險 C: 靜態與動態頁面策略（ISR/SSG）
- Build 現況：
  - Static: `/`, `/guide`
  - Dynamic: `/scenarios`, `/play/[id]`, `/api/*`
- 解讀：`/scenarios` 使用 `searchParams`，`/play/[id]` 為動態路由，故目前為動態渲染。
- 建議：
  - 若 scenario 資料更新頻率低，可評估 `generateStaticParams` + SSG（或 ISR）降低 TTFB。
  - 若需即時參數過濾，維持動態渲染，並優化資料載入路徑。

## 5) 後續部署步驟（待憑證）

1. 在本機執行 `npx vercel login`（或設定有效 `VERCEL_TOKEN`）。
2. 在 Vercel 專案設定環境變數（至少 Production + Preview）：
   - `GOOGLE_GENERATIVE_AI_API_KEY`
3. 執行：
   - `npx vercel --prod --yes`
4. 回傳部署 URL 並驗證：
   - `/api/chat` streaming
   - `/api/feedback` 長回應
   - `/api/evaluate`

## 6) 官方參考

- Vercel Functions Duration:
  - https://vercel.com/docs/functions/configuring-functions/duration
- Next.js `maxDuration`（Route Segment Config）:
  - https://nextjs.org/docs/app/api-reference/file-conventions/route-segment-config#maxduration
