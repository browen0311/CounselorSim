# 輔你同行 CounselorSim — 部署指南

## 部署資訊

- **平台**：Vercel
- **正式網址**：https://web-lake-two-21.vercel.app
- **框架**：Next.js 16.1.6
- **部署方式**：Vercel CLI 直接部署（非 GitHub 連結）

## 環境變數

| 變數名稱 | 說明 | 設定位置 |
|---------|------|---------|
| `GOOGLE_GENERATIVE_AI_API_KEY` | Google Gemini API Key | Vercel Dashboard + 本地 `.env.local` |

## 部署指令

```bash
# 在 web/ 目錄下執行
cd web

# Preview 部署（測試用）
vercel

# Production 部署（正式）
vercel --prod
```

## API 路由設定

所有 API 路由設定 `maxDuration: 60` 秒（見 `vercel.json`）：

- `/api/chat` — 角色扮演對話（streaming）
- `/api/evaluate` — 使用者訊息評估
- `/api/feedback` — 結束後回饋報告

## 注意事項

- `.env.local` 已加入 `.gitignore`，不會被提交
- Vercel 環境變數需在 Dashboard 或 CLI 另外設定
- 免費方案 Serverless Function 最大執行時間為 60 秒
- 每次程式碼更新後需手動執行 `vercel --prod` 重新部署
