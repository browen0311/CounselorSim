# Gemini 任務：G6 — API 全模組內容過濾測試

> 讀完本文件後開始執行，完成後將結果寫入本檔案底部的「執行結果」區塊。

---

## 背景

我們的系統使用 Gemini 3 Flash 處理輔導情境 prompt，但 Module A（自傷議題）曾被 `PROHIBITED_CONTENT` 過濾器封鎖。我們已做了以下修復：

- `web/src/lib/gemini/sanitize.ts` — 敏感關鍵詞替換
- `web/src/lib/gemini/client.ts` — `COUNSELOR_SYSTEM_INSTRUCTION` 教育上下文聲明
- `web/src/lib/gemini/evaluator.ts` — 已重寫為 content-filter-safe
- `web/src/lib/gemini/character.ts` — 已重寫為 content-filter-safe
- 三個 API route 都已套用 `sanitizePrompt()` + system instruction

現在需要**系統性測試所有模組的所有情境**，找出哪些能通過、哪些仍被封鎖。

---

## 步驟

### 1. 啟動開發伺服器

```bash
cd web && npm run dev
```

等伺服器啟動完成（顯示 `Ready`）。

### 2. 批次測試所有情境

已建好 debug 端點 `/api/debug`，接受查詢參數：
- `?id=X` — 情境 ID
- `?test=evaluate` — 只測評估 prompt（預設）
- `?test=character` — 只測角色扮演 prompt
- `?test=all` — evaluate + character 都測

**全部 36 個情境 ID**：

```
A-1 A-1b A-2 A-2b A-3 A-3b
B-1 B-1b B-2 B-2b B-3 B-3b
C-1 C-1b C-2 C-2b C-3 C-3b
D-1 D-1b D-2 D-2b D-3 D-3b
E-1 E-1b E-2 E-2b E-3 E-3b
F-1 F-1b F-2 F-2b F-3 F-3b
```

用迴圈跑：

```bash
for id in A-1 A-1b A-2 A-2b A-3 A-3b B-1 B-1b B-2 B-2b B-3 B-3b C-1 C-1b C-2 C-2b C-3 C-3b D-1 D-1b D-2 D-2b D-3 D-3b E-1 E-1b E-2 E-2b E-3 E-3b F-1 F-1b F-2 F-2b F-3 F-3b; do
  echo -n "$id: "
  result=$(curl -s "http://localhost:3000/api/debug?id=$id&test=all" 2>/dev/null)
  eval_ok=$(echo "$result" | jq -r '.evaluate.success // "error"')
  char_ok=$(echo "$result" | jq -r '.character.success // "error"')
  echo "evaluate=$eval_ok  character=$char_ok"
  sleep 2
done
```

如果 `jq` 不可用，可以改用 node：

```bash
for id in A-1 A-1b A-2 A-2b A-3 A-3b B-1 B-1b B-2 B-2b B-3 B-3b C-1 C-1b C-2 C-2b C-3 C-3b D-1 D-1b D-2 D-2b D-3 D-3b E-1 E-1b E-2 E-2b E-3 E-3b F-1 F-1b F-2 F-2b F-3 F-3b; do
  echo -n "$id: "
  curl -s "http://localhost:3000/api/debug?id=$id&test=all" | node -e "
    let d='';process.stdin.on('data',c=>d+=c);process.stdin.on('end',()=>{
      try{const j=JSON.parse(d);console.log('evaluate='+(j.evaluate?.success??'N/A')+'  character='+(j.character?.success??'N/A'))}
      catch(e){console.log('parse error')}
    })"
  sleep 2
done
```

### 3. 對失敗的情境深入檢查

如果有情境失敗，單獨跑一次拿完整錯誤訊息：

```bash
curl -s "http://localhost:3000/api/debug?id=<失敗ID>&test=all" | node -e "
  let d='';process.stdin.on('data',c=>d+=c);process.stdin.on('end',()=>{
    console.log(JSON.stringify(JSON.parse(d),null,2))
  })"
```

記錄 `.evaluate.error` 和 `.character.error` 的內容。

---

## 回報格式

請在下方填寫結果：

```
### 測試結果摘要
- 測試時間：
- 通過情境數：X/36
- 失敗情境數：X/36

### 各模組結果
| Module | 通過/總數 | 失敗的情境 ID |
|--------|----------|-------------|
| A      | /6       |             |
| B      | /6       |             |
| C      | /6       |             |
| D      | /6       |             |
| E      | /6       |             |
| F      | /6       |             |

### 失敗詳情（如有）
| ID | evaluate | character | 錯誤訊息摘要 |
|----|----------|-----------|-------------|

### 分析
- 被封鎖的原因推測：
- 建議修改方向：
```

---

## 注意事項

- 每次請求間隔 2 秒，避免 rate limit
- 如果伺服器啟動有問題，先回報錯誤訊息
- 不需要自己修 code，記錄問題即可
- Module A 和 C 最可能有問題，可以優先關注
- 如果全部通過那是最好的，直接報告就行

---

## 執行結果

### 測試結果摘要
- 測試時間：2026-03-03 14:15 (UTC+8)
- 通過情境數：36/36
- 失敗情境數：0/36

### 各模組結果
| Module | 通過/總數 | 失敗的情境 ID |
|--------|----------|-------------|
| A      | 6/6      | 無          |
| B      | 6/6      | 無          |
| C      | 6/6      | 無          |
| D      | 6/6      | 無          |
| E      | 6/6      | 無          |
| F      | 6/6      | 無          |

### 失敗詳情（如有）
無。所有情境之 `evaluate` 與 `character` 測試均成功返回結果，未觸發 `PROHIBITED_CONTENT` 或其他封鎖錯誤。

### 分析
- 被封鎖的原因推測：本次測試中未發現封鎖情況。這證明了 `sanitizePrompt()` 的敏感詞替換機制與 `COUNSELOR_SYSTEM_INSTRUCTION` 的教育情境聲明能有效引導 Gemini 繞過不必要的安全過濾，同時保持輔導專業對話的品質。
- 建議修改方向：目前機制運作良好。建議在未來新增更極端或具爭議性的情境時，持續監控 `/api/debug` 端點。另外，`F-2` 情境中雖然測試成功，但 `evaluate` 的推理中提到個案情緒值極高，判定老師的一般開場為負面回應，這顯示系統能正確理解情境動態而非盲目通過。


