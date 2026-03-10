# 影像資產與 AI 生圖規範 (Visual Assets & AI Prompt Spec)

> **目標**：確保全系統視覺風格一致，並支援透過 Nano Banana Pro 或其他 AI 工具「一鍵調整畫風」。

---

## 一、風格主軸 (Global Visual Style)

目前設定為：**「溫暖治癒系插畫 (Warm Healing Illustration)」**。
這與品牌語調中的「學姐」人格相契合，能降低使用者在面對沉重議題（如自傷、霸凌）時的心理壓力。

### 1.1 全域風格提示詞 (The Style Base)
當您需要更換畫風時，只需修改此段文字：
> **Prompt Base**: `Flat illustration, warm and soft lighting, cozy atmosphere, pastel color palette, minimalist vector art, gentle brushstrokes, anime aesthetic but professional, high quality, clean background.`

---

## 二、模組視覺規範 (Module Visuals)

根據 `design-system.md`，各模組有其代表色，生圖時需加入顏色引導：

| 模組 | 主題 | 顏色關鍵字 | 視覺建議 |
|------|------|------------|----------|
| **Module A** | 情緒危機 | `Soft Red, Warm Pink` | 著重於「陪伴」與「接住情緒」，避免過於血腥或恐怖。 |
| **Module B** | 霸凌衝突 | `Orange, Amber` | 著重於「對話」與「界線」，呈現人際間的微妙張力。 |
| **Module C** | 家庭議題 | `Nature Green, Leaf` | 使用植物、窗光、家的輪廓作為背景元素。 |
| **Module D** | 拒學適應 | `Sky Blue, Clear Air` | 著重於「空間感」，如教室外的長廊、雲朵。 |
| **Module E** | 性別議題 | `Soft Purple, Lavender` | 使用流動的線條、多元色彩的點綴。 |

---

## 三、資產清單與提示詞模板 (Asset Inventory & Prompts)

### 3.1 情境卡片背景 (Scenario Card Backgrounds)
用於 `/scenarios` 頁面的卡片。
*   **模板**: `[Style Base] + [Module Color] + [Subject Index] + specific element`
*   **範例 (A-1 手臂上的割痕)**: 
    *   `Flat illustration, warm pink tones, a wooden desk with a single band-aid, soft sunlight from a window, minimalist, peaceful.`

### 3.2 個案頭像 (Character Avatars)
用於對話視窗。建議生成圓形或可去背的半身像。
*   **模板**: `[Style Base] + Junior high school student, Taiwanese, neutral expression, [Hair Style], wearing simple school uniform, [Module Color] background circle.`
*   **範例 (國中女生)**: 
    *   `Minimalist avatar, Taiwanese junior high school girl, bob haircut, soft gaze, wearing white uniform, soft teal background, flat vector.`

### 3.3 使用指南插圖 (Guide Illustrations)
用於 `/guide` 頁面。
*   **範例 (教練提示功能)**: 
    *   `A glowing lightbulb inside a warm speech bubble, a hand pointing at it, flat illustration, soft gold and teal palette.`

---

## 四、維護與調整建議

1.  **一鍵換畫風**：如果您想從「日系插畫」換成「3D 黏土風」，只需將 `Style Base` 改為 `3D render, claymorphism, soft shadows, Octane render, C4D style`。
2.  **圖片存放**：
    *   原始圖檔：`web/public/assets/raw/` (保留 AI 輸出的原始解析度)
    *   優化圖檔：`web/public/assets/images/` (轉換為 WebP 格式)
3.  **記錄**：每次生圖後，請將最終使用的 Seed 值與 Prompt 記錄在下方「生圖紀錄」區塊，以便未來產出風格一致的新情境圖。

---

## 五、生圖紀錄 (History)

| 日期 | 資產名稱 | 最終 Prompt | 模型 / Seed |
|------|----------|-------------|-------------|
| 2026/03/02 | 全域風格定義 | (見 1.1) | Nano Banana Pro / Default |
