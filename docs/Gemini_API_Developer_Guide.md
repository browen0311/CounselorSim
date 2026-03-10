# Gemini API 開發備忘錄

> 最後更新：2026-02-27  
> 基於 Google Gemini API 最新文件整理

---

## 目錄

1. [可用模型一覽](#1-可用模型一覽)
2. [SDK 安裝與初始化](#2-sdk-安裝與初始化)
3. [基本文字生成](#3-基本文字生成)
4. [串流輸出](#4-串流輸出)
5. [多輪對話 (Chat)](#5-多輪對話-chat)
6. [多模態輸入 (圖片/影片/音訊/PDF)](#6-多模態輸入)
7. [結構化輸出 (Structured Output)](#7-結構化輸出-structured-output)
8. [Function Calling (工具呼叫)](#8-function-calling-工具呼叫)
9. [Grounding with Google Search](#9-grounding-with-google-search)
10. [URL Context Tool](#10-url-context-tool)
11. [Context Caching (快取)](#11-context-caching-快取)
12. [Live API (即時串流)](#12-live-api-即時串流)
13. [定價資訊](#13-定價資訊)
14. [Rate Limits 與最佳實踐](#14-rate-limits-與最佳實踐)
15. [從舊版 SDK 遷移](#15-從舊版-sdk-遷移)

---

## 1. 可用模型一覽

| 模型名稱 | 用途 | 特點 |
|---------|------|------|
| `gemini-3.1-pro-preview` | 最新旗艦模型 | 複雜推理、多模態、1M token 上下文 |
| `gemini-3-pro-preview` | 高階推理 | 複雜任務、多步驟推理 |
| `gemini-3-flash-preview` | 通用快速模型 | 性價比高、速度快 |
| `gemini-2.5-pro` | 進階思考模型 | 深度推理 (Thinking) |
| `gemini-2.5-flash` | 多模態快速模型 | 改進的多模態能力 |
| `gemini-2.5-flash-lite` | 大量請求 | 最低成本、高吞吐量 |
| `gemini-2.0-flash` | 快速多模態 | 低延遲、成本效率高 |

### 模型選擇建議

- **一般任務**：`gemini-3-flash-preview`（速度快、成本低）
- **複雜推理**：`gemini-3-pro-preview` 或 `gemini-2.5-pro`
- **高流量/低成本**：`gemini-2.5-flash-lite`
- **即時音訊串流**：`gemini-2.5-flash-native-audio-preview`

---

## 2. SDK 安裝與初始化

### 安裝新版 SDK

```bash
pip install google-genai
```

> **重要**：舊版 `google-generativeai` 已於 2025-11-30 停止支援，請使用新版 `google-genai`。

### 系統需求

- Python >= 3.10

### 初始化 Client

```python
from google import genai
from google.genai import types

# 方式一：使用環境變數 GEMINI_API_KEY（推薦）
client = genai.Client()

# 方式二：直接傳入 API Key
client = genai.Client(api_key="YOUR_API_KEY")

# 方式三：使用 Vertex AI
client = genai.Client(
    vertexai=True,
    project="your-project-id",
    location="us-central1"
)
```

### 取得 API Key

前往 [Google AI Studio](https://aistudio.google.com/) 免費申請 API Key。

---

## 3. 基本文字生成

```python
from google import genai

client = genai.Client()

response = client.models.generate_content(
    model="gemini-3-flash-preview",
    contents="用一句話解釋量子計算"
)

print(response.text)
```

### 使用生成參數

```python
from google.genai import types

config = types.GenerateContentConfig(
    temperature=0.7,
    top_p=0.95,
    top_k=40,
    max_output_tokens=2048,
    stop_sequences=["\n\n"],
    system_instruction="你是一位專業的資安專家，請用繁體中文回答。",
)

response = client.models.generate_content(
    model="gemini-3-flash-preview",
    contents="什麼是 SQL Injection？",
    config=config,
)

print(response.text)
```

---

## 4. 串流輸出

使用 `generate_content_stream()` 實現逐步輸出：

```python
response = client.models.generate_content_stream(
    model="gemini-3-flash-preview",
    contents="寫一篇關於 AI 安全的文章"
)

for chunk in response:
    print(chunk.text, end="", flush=True)
```

### 非同步串流

```python
import asyncio

async def stream_response():
    async for chunk in await client.aio.models.generate_content_stream(
        model="gemini-3-flash-preview",
        contents="寫一篇關於 AI 安全的文章"
    ):
        print(chunk.text, end="", flush=True)

asyncio.run(stream_response())
```

---

## 5. 多輪對話 (Chat)

```python
from google import genai
from google.genai import types

client = genai.Client()

chat = client.chats.create(
    model="gemini-3-flash-preview",
    config=types.GenerateContentConfig(
        system_instruction="你是一位友善的 AI 助手。",
    ),
)

# 第一輪
response = chat.send_message("你好！我叫小明。")
print(response.text)

# 第二輪（自動帶入歷史上下文）
response = chat.send_message("我剛才說我叫什麼名字？")
print(response.text)

# 查看完整對話歷史
for message in chat.history:
    print(f"{message.role}: {message.parts[0].text}")
```

---

## 6. 多模態輸入

Gemini 支援文字、圖片、影片、音訊、PDF 等多種輸入。

### 圖片輸入

```python
from google import genai
from google.genai import types
import pathlib

client = genai.Client()

# 從本地檔案
image_bytes = pathlib.Path("screenshot.png").read_bytes()

response = client.models.generate_content(
    model="gemini-3-flash-preview",
    contents=[
        types.Content(
            parts=[
                types.Part.from_text("描述這張圖片的內容"),
                types.Part.from_bytes(data=image_bytes, mime_type="image/png"),
            ]
        )
    ],
)

print(response.text)
```

### 使用 URL 圖片

```python
response = client.models.generate_content(
    model="gemini-3-flash-preview",
    contents=[
        types.Content(
            parts=[
                types.Part.from_text("這張圖片裡有什麼？"),
                types.Part.from_uri(
                    file_uri="https://example.com/image.jpg",
                    mime_type="image/jpeg"
                ),
            ]
        )
    ],
)
```

### 上傳大型檔案（影片/音訊/PDF）

```python
# 先上傳檔案
uploaded_file = client.files.upload(
    file="video.mp4",
    config={"display_name": "Demo Video"}
)

# 等待處理完成
import time
while uploaded_file.state == "PROCESSING":
    time.sleep(5)
    uploaded_file = client.files.get(name=uploaded_file.name)

# 使用已上傳的檔案
response = client.models.generate_content(
    model="gemini-3-flash-preview",
    contents=[
        types.Content(
            parts=[
                types.Part.from_text("總結這段影片的內容"),
                types.Part.from_uri(
                    file_uri=uploaded_file.uri,
                    mime_type=uploaded_file.mime_type
                ),
            ]
        )
    ],
)

print(response.text)
```

---

## 7. 結構化輸出 (Structured Output)

使用 Pydantic 模型定義輸出格式，確保回應符合指定的 JSON Schema。

### 基本用法

```python
from google import genai
from pydantic import BaseModel

client = genai.Client()

class Vulnerability(BaseModel):
    name: str
    severity: str        # "low" | "medium" | "high" | "critical"
    description: str
    cve_id: str | None
    remediation: str

response = client.models.generate_content(
    model="gemini-3-flash-preview",
    contents="列出 3 個常見的 Web 應用程式漏洞",
    config={
        "response_mime_type": "application/json",
        "response_schema": list[Vulnerability],
    },
)

# 自動解析為 Pydantic 物件
vulns: list[Vulnerability] = response.parsed

for v in vulns:
    print(f"[{v.severity.upper()}] {v.name}: {v.description}")
```

### 列舉類型限制

```python
from enum import Enum

class RiskLevel(str, Enum):
    LOW = "low"
    MEDIUM = "medium"
    HIGH = "high"
    CRITICAL = "critical"

class Finding(BaseModel):
    title: str
    risk: RiskLevel
    details: str

response = client.models.generate_content(
    model="gemini-3-flash-preview",
    contents="分析此系統的安全風險",
    config={
        "response_mime_type": "application/json",
        "response_schema": list[Finding],
    },
)
```

---

## 8. Function Calling (工具呼叫)

讓模型決定何時呼叫外部函數，並提供所需參數。

### 定義與使用

```python
from google import genai
from google.genai import types

client = genai.Client()

# 定義函數宣告
nmap_scan_function = {
    "name": "run_nmap_scan",
    "description": "對指定目標執行 Nmap 端口掃描",
    "parameters": {
        "type": "object",
        "properties": {
            "target": {
                "type": "string",
                "description": "目標 IP 或域名"
            },
            "ports": {
                "type": "string",
                "description": "端口範圍，例如 '1-1000' 或 '80,443,8080'"
            },
            "scan_type": {
                "type": "string",
                "enum": ["syn", "tcp", "udp", "version"],
                "description": "掃描類型"
            }
        },
        "required": ["target"]
    }
}

# 包裝為 Tool
tools = types.Tool(function_declarations=[nmap_scan_function])
config = types.GenerateContentConfig(tools=[tools])

# 發送請求
response = client.models.generate_content(
    model="gemini-3-flash-preview",
    contents="掃描 192.168.1.1 的前 1000 個端口",
    config=config,
)

# 檢查是否有 function call
part = response.candidates[0].content.parts[0]
if part.function_call:
    fc = part.function_call
    print(f"呼叫函數: {fc.name}")
    print(f"參數: {fc.args}")

    # 執行實際函數後，回傳結果給模型
    function_result = {"open_ports": [22, 80, 443], "scan_time": "3.2s"}

    # 構建 function response 並繼續對話
    response2 = client.models.generate_content(
        model="gemini-3-flash-preview",
        contents=[
            types.Content(role="user", parts=[
                types.Part.from_text("掃描 192.168.1.1 的前 1000 個端口")
            ]),
            types.Content(role="model", parts=[part]),
            types.Content(role="user", parts=[
                types.Part.from_function_response(
                    name=fc.name,
                    response=function_result
                )
            ]),
        ],
        config=config,
    )
    print(response2.text)
```

### 使用 Python 函數自動推斷

```python
def get_weather(city: str, unit: str = "celsius") -> dict:
    """取得指定城市的天氣資訊。

    Args:
        city: 城市名稱
        unit: 溫度單位，celsius 或 fahrenheit
    """
    return {"temperature": 25, "condition": "sunny"}

# SDK 可以從 Python 函數自動推斷 function declaration
tools = types.Tool(function_declarations=[get_weather])
```

---

## 9. Grounding with Google Search

讓模型連接即時網路資訊，減少幻覺並提供引用來源。

```python
from google import genai
from google.genai import types

client = genai.Client()

response = client.models.generate_content(
    model="gemini-3-flash-preview",
    contents="2026 年最新的 AI 安全趨勢是什麼？",
    config=types.GenerateContentConfig(
        tools=[types.Tool(google_search=types.GoogleSearch())]
    ),
)

print(response.text)

# 存取 grounding 元資料
if response.candidates[0].grounding_metadata:
    metadata = response.candidates[0].grounding_metadata
    for chunk in metadata.grounding_chunks:
        print(f"來源: {chunk.web.title} - {chunk.web.uri}")
```

---

## 10. URL Context Tool

讓模型存取指定 URL 的內容來增強回應。

```python
from google import genai
from google.genai import types

client = genai.Client()

response = client.models.generate_content(
    model="gemini-3-flash-preview",
    contents="總結這篇文章的重點: https://example.com/article",
    config=types.GenerateContentConfig(
        tools=[types.Tool(url_context=types.UrlContext())]
    ),
)

print(response.text)
```

---

## 11. Context Caching (快取)

### 隱式快取（自動啟用）

大多數 Gemini 模型自 2025-05-08 起自動啟用隱式快取，無需任何設定。當連續請求包含相同的前綴 token 時，系統自動快取並降低費用。

### 顯式快取

適用於需要跨多次請求重複使用大型內容（如影片、長文件）的場景。

```python
from google import genai
from google.genai import types

client = genai.Client()

# 建立快取
cache = client.caches.create(
    model="gemini-3-flash-preview",
    config=types.CreateCachedContentConfig(
        display_name="security-docs",
        system_instruction="你是資安專家，根據以下文件回答問題。",
        contents=[
            types.Content(parts=[
                types.Part.from_text("（此處放入大量參考文件內容）")
            ])
        ],
        ttl="3600s",  # 快取有效時間 1 小時
    ),
)

# 使用快取進行多次查詢
response = client.models.generate_content(
    model="gemini-3-flash-preview",
    contents="文件中提到哪些漏洞類型？",
    config=types.GenerateContentConfig(
        cached_content=cache.name,
    ),
)

print(response.text)
```

---

## 12. Live API (即時串流)

Live API 支援低延遲的即時音訊/影片串流互動。

```python
import asyncio
from google import genai
from google.genai import types

client = genai.Client()

async def live_session():
    config = types.LiveConnectConfig(
        response_modalities=["TEXT"],
    )

    async with client.aio.live.connect(
        model="gemini-2.5-flash",
        config=config
    ) as session:
        message = types.LiveClientMessage(
            client_content=types.LiveClientContent(
                turns=[
                    types.Content(
                        role="user",
                        parts=[types.Part.from_text("你好，請介紹自己")]
                    )
                ],
                turn_complete=True,
            )
        )
        await session.send(message)

        async for response in session.receive():
            if response.text:
                print(response.text, end="")

asyncio.run(live_session())
```

### 即時音訊串流

```python
async with client.aio.live.connect(
    model="gemini-2.5-flash-native-audio-preview",
    config=types.LiveConnectConfig(
        response_modalities=["AUDIO"],
    )
) as session:
    # 發送 PCM 音訊資料（16-bit, 16kHz, mono）
    await session.send_realtime_input(audio=audio_bytes)

    async for response in session.receive():
        if response.data:
            # 播放回應音訊（24kHz PCM）
            play_audio(response.data)
```

---

## 13. 定價資訊

### Free Tier（免費）

- 所有模型均有免費額度
- 內容可能被用於改進 Google 產品
- 適合開發測試

### Pay-as-You-Go（按量付費）

| 模型 | 輸入 ($/1M tokens) | 輸出 ($/1M tokens) | 備註 |
|------|-------------------|-------------------|------|
| Gemini 3.1 Pro (≤200k) | $2.00 | $12.00 | 最新旗艦 |
| Gemini 3.1 Pro (>200k) | $4.00 | $18.00 | 長上下文加價 |
| Gemini 3 Flash | $0.50 | $3.00 | 高性價比 |
| Gemini 2.5 Pro | $1.25 | $10.00 | 深度推理 |
| Gemini 2.5 Flash | $0.30 | $2.50 | 快速便宜 |

### Batch API（批次處理）

所有模型的 Batch API 享有 **50% 折扣**（非即時，適合大量離線處理）。

### 其他費用

- **Context Caching 儲存**：依模型定價
- **Grounding with Google Search**：每月免費額度後 $14/1,000 次查詢

---

## 14. Rate Limits 與最佳實踐

### 錯誤處理

```python
from google.genai import errors

try:
    response = client.models.generate_content(
        model="gemini-3-flash-preview",
        contents="Hello"
    )
except errors.ClientError as e:
    print(f"客戶端錯誤 (4xx): {e}")
except errors.ServerError as e:
    print(f"伺服器錯誤 (5xx): {e}")
except errors.APIError as e:
    print(f"API 錯誤: {e}")
```

### 重試機制

```python
import time
from google.genai import errors

def generate_with_retry(client, model, contents, max_retries=3):
    for attempt in range(max_retries):
        try:
            return client.models.generate_content(
                model=model,
                contents=contents,
            )
        except errors.ServerError:
            if attempt < max_retries - 1:
                wait = 2 ** attempt
                time.sleep(wait)
            else:
                raise
```

### 最佳實踐

1. **使用環境變數**存放 API Key，不要硬編碼
2. **選擇合適的模型**：簡單任務用 Flash，複雜推理用 Pro
3. **善用 Context Caching**：重複使用大型上下文時可大幅降低成本
4. **設定 `max_output_tokens`**：避免不必要的長回應
5. **使用結構化輸出**：需要特定格式時，用 Pydantic + JSON Schema
6. **實作 Exponential Backoff**：處理 rate limit 錯誤

---

## 15. 從舊版 SDK 遷移

### 主要差異

| 舊版 `google-generativeai` | 新版 `google-genai` |
|---------------------------|---------------------|
| `import google.generativeai as genai` | `from google import genai` |
| `genai.configure(api_key=...)` | `client = genai.Client(api_key=...)` |
| `genai.GenerativeModel(model)` | `client.models.generate_content(model=...)` |
| `model.generate_content(...)` | `client.models.generate_content(...)` |
| `model.start_chat()` | `client.chats.create(model=...)` |
| `GenerationConfig(...)` | `types.GenerateContentConfig(...)` |
| `genai.upload_file(...)` | `client.files.upload(...)` |

### 快速遷移範例

**舊版（已棄用）：**

```python
import google.generativeai as genai

genai.configure(api_key="YOUR_KEY")
model = genai.GenerativeModel("gemini-1.5-flash")
response = model.generate_content("Hello")
print(response.text)
```

**新版（推薦）：**

```python
from google import genai

client = genai.Client(api_key="YOUR_KEY")
response = client.models.generate_content(
    model="gemini-3-flash-preview",
    contents="Hello"
)
print(response.text)
```

---

## 附錄：快速參考卡

```python
# ─── 安裝 ───
# pip install google-genai

# ─── 基本用法 ───
from google import genai
from google.genai import types

client = genai.Client()  # 讀取 GEMINI_API_KEY 環境變數

# 文字生成
r = client.models.generate_content(model="gemini-3-flash-preview", contents="prompt")

# 串流
for chunk in client.models.generate_content_stream(model="gemini-3-flash-preview", contents="prompt"):
    print(chunk.text, end="")

# 對話
chat = client.chats.create(model="gemini-3-flash-preview")
r = chat.send_message("Hello")

# 結構化輸出
r = client.models.generate_content(
    model="gemini-3-flash-preview",
    contents="prompt",
    config={"response_mime_type": "application/json", "response_schema": MyModel},
)
parsed = r.parsed

# Function Calling
tools = types.Tool(function_declarations=[my_func])
config = types.GenerateContentConfig(tools=[tools])
r = client.models.generate_content(model="gemini-3-flash-preview", contents="prompt", config=config)

# Grounding
config = types.GenerateContentConfig(tools=[types.Tool(google_search=types.GoogleSearch())])
r = client.models.generate_content(model="gemini-3-flash-preview", contents="prompt", config=config)
```

---

## 參考連結

- [Gemini API 官方文件](https://ai.google.dev/gemini-api/docs)
- [Python SDK (google-genai)](https://pypi.org/project/google-genai/)
- [Python SDK 文件](https://googleapis.github.io/python-genai/)
- [Google AI Studio](https://aistudio.google.com/)
- [遷移指南](https://ai.google.dev/gemini-api/docs/migrate)
- [Gemini API Cookbook (GitHub)](https://github.com/google-gemini/cookbook)
- [定價頁面](https://ai.google.dev/gemini-api/docs/pricing)
