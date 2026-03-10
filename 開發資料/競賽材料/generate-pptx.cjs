const pptxgen = require("pptxgenjs");
const fs = require("fs");
const path = require("path");
const pres = new pptxgen();

// ── Screenshot paths (place screenshots in ./screenshots/ directory) ──
const SCREENSHOT_DIR = path.join(__dirname, "screenshots");
function tryImage(filename) {
  const p = path.join(SCREENSHOT_DIR, filename);
  return fs.existsSync(p) ? p : null;
}

pres.layout = "LAYOUT_16x9";
pres.author = "CounselorSim Team";
pres.title = "輔你同行｜CounselorSim — AI 輔導晤談演練系統";

// ── Design Tokens ──
const C = {
  teal:     "0D9488",
  tealDk:   "0F766E",
  tealLt:   "CCFBF1",
  tealXlt:  "F0FDFA",
  dark:     "134E4A",
  darkBg:   "0C3632",
  white:    "FFFFFF",
  off:      "F8FAFB",
  gray50:   "F8FAFC",
  gray100:  "F1F5F9",
  gray200:  "E2E8F0",
  gray300:  "CBD5E1",
  gray400:  "94A3B8",
  gray500:  "64748B",
  gray600:  "475569",
  gray700:  "334155",
  gray800:  "1E293B",
  amber:    "F59E0B",
  amberLt:  "FEF3C7",
  red:      "EF4444",
  redMod:   "DC2626",
  orange:   "F97316",
  green:    "22C55E",
  greenDk:  "16A34A",
  sky:      "0EA5E9",
  purple:   "A855F7",
  pink:     "EC4899",
};
const FONT_TITLE = "Calibri";
const FONT_BODY  = "Calibri";

// Helper: fresh shadow factory
const cardShadow = () => ({ type: "outer", blur: 4, offset: 2, angle: 135, color: "000000", opacity: 0.08 });
const softShadow = () => ({ type: "outer", blur: 6, offset: 2, angle: 135, color: "000000", opacity: 0.10 });

// Helper: add a dark slide with teal bottom bar
function addDarkSlide() {
  const s = pres.addSlide();
  s.background = { color: C.darkBg };
  s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 5.225, w: 10, h: 0.4, fill: { color: C.teal } });
  return s;
}

// Helper: add a light content slide with teal top bar
function addContentSlide(title, subtitle) {
  const s = pres.addSlide();
  s.background = { color: C.white };
  // top bar
  s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 10, h: 0.06, fill: { color: C.teal } });
  // title
  s.addText(title, {
    x: 0.6, y: 0.25, w: 8.8, h: 0.5,
    fontSize: 26, fontFace: FONT_TITLE, color: C.dark, bold: true, margin: 0
  });
  if (subtitle) {
    s.addText(subtitle, {
      x: 0.6, y: 0.75, w: 8.8, h: 0.35,
      fontSize: 13, fontFace: FONT_BODY, color: C.gray500, margin: 0
    });
  }
  // bottom subtle line
  s.addShape(pres.shapes.RECTANGLE, { x: 0.6, y: 5.3, w: 8.8, h: 0.01, fill: { color: C.gray200 } });
  return s;
}

// Helper: add a card rectangle
function addCard(slide, x, y, w, h, opts = {}) {
  slide.addShape(pres.shapes.RECTANGLE, {
    x, y, w, h,
    fill: { color: opts.fill || C.white },
    shadow: cardShadow(),
    line: opts.border ? { color: opts.border, width: 1 } : undefined
  });
}

// ════════════════════════════════════════════
// SLIDE 1: 封面
// ════════════════════════════════════════════
{
  const s = addDarkSlide();
  // Main title
  s.addText("輔你同行｜CounselorSim", {
    x: 0.8, y: 1.0, w: 8.4, h: 0.9,
    fontSize: 40, fontFace: FONT_TITLE, color: C.white, bold: true, margin: 0
  });
  // Subtitle
  s.addText("AI 輔導晤談演練系統", {
    x: 0.8, y: 1.85, w: 8.4, h: 0.55,
    fontSize: 22, fontFace: FONT_BODY, color: C.tealLt, margin: 0
  });
  // Tagline
  s.addText("讓新手輔導教師在零風險環境中安心練習", {
    x: 0.8, y: 2.6, w: 8.4, h: 0.45,
    fontSize: 16, fontFace: FONT_BODY, color: C.gray300, italic: true, margin: 0
  });
  // Info block
  s.addText([
    { text: "參賽組別：第二組・誠致程有威先生教育科技獎", options: { breakLine: true, fontSize: 12 } },
    { text: "參賽者：（姓名）｜服務單位：（學校/機構）", options: { breakLine: true, fontSize: 12 } },
    { text: "日期：2026 年 3 月", options: { breakLine: true, fontSize: 12 } },
    { text: "系統網址：https://web-lake-two-21.vercel.app", options: { fontSize: 12 } },
  ], {
    x: 0.8, y: 3.5, w: 5, h: 1.3,
    fontFace: FONT_BODY, color: C.gray400, paraSpaceAfter: 4, margin: 0
  });
  // Teal accent rectangle
  s.addShape(pres.shapes.RECTANGLE, { x: 0.8, y: 2.38, w: 2.5, h: 0.04, fill: { color: C.teal } });
}

// ════════════════════════════════════════════
// SLIDE 2: 問題與痛點
// ════════════════════════════════════════════
{
  const s = addContentSlide("新手輔導教師的困境", "實踐成效及挑戰性 30%");
  // Left column - problem statement
  s.addText("臺灣每年有大量新進輔導教師\n面對的第一個個案就是「真人」\n沒有安全的模擬環境可以反覆練習", {
    x: 0.6, y: 1.3, w: 4.2, h: 1.2,
    fontSize: 14, fontFace: FONT_BODY, color: C.gray700, lineSpacingMultiple: 1.5, margin: 0
  });
  // Quote cards
  const quotes = [
    "「第一次遇到學生說想死，\n　我完全不知道怎麼回應」",
    "「面對割傷的孩子，\n　我怕問錯話讓情況更糟」",
    "「不確定什麼時候該通報、\n　什麼時候該保密」",
  ];
  quotes.forEach((q, i) => {
    const yy = 2.8 + i * 0.85;
    addCard(s, 0.6, yy, 4.2, 0.75, { border: C.gray200 });
    s.addShape(pres.shapes.RECTANGLE, { x: 0.6, y: yy, w: 0.06, h: 0.75, fill: { color: C.red } });
    s.addText(q, {
      x: 0.85, y: yy + 0.08, w: 3.8, h: 0.6,
      fontSize: 11, fontFace: FONT_BODY, color: C.gray700, italic: true, margin: 0
    });
  });
  // Right - big stat callout
  addCard(s, 5.3, 1.3, 4.1, 3.7);
  s.addText("現況", {
    x: 5.6, y: 1.5, w: 3.5, h: 0.35,
    fontSize: 14, fontFace: FONT_TITLE, color: C.teal, bold: true, margin: 0
  });
  s.addText([
    { text: "第一次晤談\n就是真人個案", options: { fontSize: 28, bold: true, color: C.dark, breakLine: true } },
    { text: "\n", options: { fontSize: 10, breakLine: true } },
    { text: "新手輔導教師缺乏安全的\n模擬環境反覆練習，面對\n情緒危機時容易手足無措", options: { fontSize: 13, color: C.gray600 } },
  ], {
    x: 5.6, y: 2.1, w: 3.5, h: 2.5,
    fontFace: FONT_BODY, margin: 0
  });
}

// ════════════════════════════════════════════
// SLIDE 3: 解決方案一覽
// ════════════════════════════════════════════
{
  const s = addContentSlide("輔你同行——你的 AI 輔導演練夥伴", "完成度及可推廣性 40%");
  // One-liner
  s.addText("Web App 開箱即用 + Custom GPT 自主定製——雙版本滿足不同教師需求，與 AI 虛擬個案反覆互動練習。", {
    x: 0.6, y: 1.2, w: 8.8, h: 0.5,
    fontSize: 14, fontFace: FONT_BODY, color: C.gray600, margin: 0
  });
  // 6 highlight cards (2x3 grid)
  const highlights = [
    { num: "6", label: "大模組", desc: "日常行為、情緒危機\n霸凌、家庭、拒學、性別", color: C.teal },
    { num: "18", label: "個情境", desc: "初階→中階→進階\n漸進式學習設計", color: C.tealDk },
    { num: "4", label: "個隱藏數值", desc: "信任、開放、情緒、危機\n驅動即時動態反應", color: C.sky },
    { num: "15", label: "種行為分類", desc: "即時回饋每句話\n的輔導技巧", color: C.purple },
    { num: "6", label: "大能力評量", desc: "結構化回饋報告\n像資深督導指導", color: C.amber },
    { num: "2", label: "個版本", desc: "Web App 開箱即用\nCustom GPT 自訂擴充", color: C.greenDk },
  ];
  highlights.forEach((h, i) => {
    const col = i % 3;
    const row = Math.floor(i / 3);
    const cx = 0.6 + col * 3.1;
    const cy = 1.95 + row * 1.65;
    addCard(s, cx, cy, 2.85, 1.45);
    // colored left strip
    s.addShape(pres.shapes.RECTANGLE, { x: cx, y: cy, w: 0.06, h: 1.45, fill: { color: h.color } });
    // big number
    s.addText(h.num, {
      x: cx + 0.2, y: cy + 0.1, w: 1.0, h: 0.6,
      fontSize: 36, fontFace: FONT_TITLE, color: h.color, bold: true, margin: 0
    });
    s.addText(h.label, {
      x: cx + 1.1, y: cy + 0.22, w: 1.5, h: 0.4,
      fontSize: 13, fontFace: FONT_BODY, color: C.gray700, bold: true, margin: 0
    });
    s.addText(h.desc, {
      x: cx + 0.2, y: cy + 0.75, w: 2.4, h: 0.6,
      fontSize: 10, fontFace: FONT_BODY, color: C.gray500, margin: 0
    });
  });
}

// ════════════════════════════════════════════
// SLIDE 4: 系統架構
// ════════════════════════════════════════════
{
  const s = addContentSlide("系統如何運作？", "實踐成效及挑戰性 30%");
  // 5-phase flow diagram
  const phases = [
    { label: "選擇", sub: "情境+設定", color: C.teal },
    { label: "簡報", sub: "背景資訊", color: C.tealDk },
    { label: "互動", sub: "角色扮演", color: C.sky },
    { label: "回饋", sub: "督導報告", color: C.purple },
    { label: "延伸", sub: "重試/成長", color: C.amber },
  ];
  phases.forEach((p, i) => {
    const px = 0.5 + i * 1.88;
    // Circle-like shape
    s.addShape(pres.shapes.OVAL, {
      x: px + 0.35, y: 1.35, w: 1.0, h: 1.0,
      fill: { color: p.color },
      shadow: cardShadow()
    });
    s.addText(p.label, {
      x: px + 0.35, y: 1.55, w: 1.0, h: 0.35,
      fontSize: 16, fontFace: FONT_TITLE, color: C.white, bold: true, align: "center", margin: 0
    });
    s.addText(p.sub, {
      x: px + 0.35, y: 1.85, w: 1.0, h: 0.3,
      fontSize: 9, fontFace: FONT_BODY, color: C.white, align: "center", margin: 0
    });
    // Arrow between phases
    if (i < 4) {
      s.addText("→", {
        x: px + 1.4, y: 1.6, w: 0.4, h: 0.35,
        fontSize: 20, fontFace: FONT_BODY, color: C.gray400, align: "center", margin: 0
      });
    }
  });
  // Tech architecture below
  addCard(s, 0.6, 2.8, 8.8, 2.3);
  s.addText("技術架構", {
    x: 0.9, y: 2.95, w: 3, h: 0.35,
    fontSize: 14, fontFace: FONT_TITLE, color: C.teal, bold: true, margin: 0
  });
  // 3 layer boxes
  const layers = [
    { label: "使用者瀏覽器", desc: "電腦 / 平板 / 手機", color: C.gray100, textColor: C.gray700 },
    { label: "Next.js Web App", desc: "Vercel 雲端部署", color: C.tealLt, textColor: C.tealDk },
    { label: "Google Gemini AI", desc: "角色扮演 + 評估 + 回饋", color: C.dark, textColor: C.white },
  ];
  layers.forEach((l, i) => {
    const lx = 0.9 + i * 2.9;
    s.addShape(pres.shapes.RECTANGLE, {
      x: lx, y: 3.5, w: 2.6, h: 1.2,
      fill: { color: l.color }, shadow: cardShadow()
    });
    s.addText(l.label, {
      x: lx, y: 3.6, w: 2.6, h: 0.4,
      fontSize: 13, fontFace: FONT_TITLE, color: l.textColor, bold: true, align: "center", margin: 0
    });
    s.addText(l.desc, {
      x: lx, y: 4.0, w: 2.6, h: 0.35,
      fontSize: 10, fontFace: FONT_BODY, color: l.textColor === C.white ? C.gray300 : C.gray500, align: "center", margin: 0
    });
    if (i < 2) {
      s.addText("→", {
        x: lx + 2.5, y: 3.85, w: 0.5, h: 0.35,
        fontSize: 18, color: C.gray400, align: "center", margin: 0
      });
    }
  });
  s.addText("每回合雙重 AI 處理：先「評估」使用者回應品質，再「角色扮演」生成個案反應", {
    x: 0.9, y: 4.8, w: 8, h: 0.3,
    fontSize: 11, fontFace: FONT_BODY, color: C.gray500, italic: true, margin: 0
  });
}

// ════════════════════════════════════════════
// SLIDE 5: 演練循環細節
// ════════════════════════════════════════════
{
  const s = addContentSlide("每個階段做什麼？", "實踐成效及挑戰性 30%");
  // Table-like layout
  const rows = [
    { phase: "選擇", system: "呈現六大模組情境卡片", user: "選情境、看難度、查歷史成績", color: C.teal },
    { phase: "簡報", system: "呈現背景故事 + 設定選項", user: "了解個案、開關教練模式", color: C.tealDk },
    { phase: "互動", system: "雙重 AI 處理（評估＋角色扮演）", user: "像真實晤談與個案對話", color: C.sky },
    { phase: "回饋", system: "AI 生成結構化報告", user: "六維能力評量、替代說法建議", color: C.purple },
    { phase: "延伸", system: "更新進度、解鎖後續", user: "查看得分、挑戰更多情境", color: C.amber },
  ];
  // Header
  s.addShape(pres.shapes.RECTANGLE, { x: 0.6, y: 1.2, w: 8.8, h: 0.45, fill: { color: C.dark } });
  s.addText("階段", { x: 0.6, y: 1.2, w: 1.5, h: 0.45, fontSize: 12, fontFace: FONT_TITLE, color: C.white, bold: true, align: "center", valign: "middle", margin: 0 });
  s.addText("系統行為", { x: 2.1, y: 1.2, w: 3.65, h: 0.45, fontSize: 12, fontFace: FONT_TITLE, color: C.white, bold: true, align: "center", valign: "middle", margin: 0 });
  s.addText("使用者體驗", { x: 5.75, y: 1.2, w: 3.65, h: 0.45, fontSize: 12, fontFace: FONT_TITLE, color: C.white, bold: true, align: "center", valign: "middle", margin: 0 });

  rows.forEach((r, i) => {
    const ry = 1.65 + i * 0.72;
    const bgColor = i % 2 === 0 ? C.gray50 : C.white;
    s.addShape(pres.shapes.RECTANGLE, { x: 0.6, y: ry, w: 8.8, h: 0.72, fill: { color: bgColor } });
    // colored pill for phase name
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, {
      x: 0.8, y: ry + 0.16, w: 1.1, h: 0.4,
      fill: { color: r.color }, rectRadius: 0.05
    });
    s.addText(r.phase, { x: 0.8, y: ry + 0.16, w: 1.1, h: 0.4, fontSize: 13, fontFace: FONT_TITLE, color: C.white, bold: true, align: "center", valign: "middle", margin: 0 });
    s.addText(r.system, { x: 2.1, y: ry, w: 3.65, h: 0.72, fontSize: 12, fontFace: FONT_BODY, color: C.gray700, valign: "middle", margin: [0, 8, 0, 8] });
    s.addText(r.user, { x: 5.75, y: ry, w: 3.65, h: 0.72, fontSize: 12, fontFace: FONT_BODY, color: C.gray600, valign: "middle", margin: [0, 8, 0, 8] });
  });
  s.addText("（此頁建議搭配系統實際截圖：情境選擇頁面、對話畫面）", {
    x: 0.6, y: 5.0, w: 8.8, h: 0.25,
    fontSize: 10, fontFace: FONT_BODY, color: C.gray400, italic: true, align: "center", margin: 0
  });
}

// ════════════════════════════════════════════
// SLIDE 6: 情境模組總覽
// ════════════════════════════════════════════
{
  const s = addContentSlide("18 個情境・6 大模組・3 級難度", "實踐成效 30% + 創意性 30%");
  const modules = [
    { id: "F", name: "日常行為與生活適應", scenarios: "F-1 學習動機低落 / F-2 手機依賴 / F-3 不服管教", color: C.pink },
    { id: "A", name: "情緒危機與自我傷害", scenarios: "A-1 手臂上的割痕 / A-2 沉默少年 / A-3 我不想活了", color: C.red },
    { id: "B", name: "霸凌與人際衝突", scenarios: "B-1 被排擠的轉學生 / B-2 網路霸凌 / B-3 失控的正義", color: C.orange },
    { id: "C", name: "家庭議題", scenarios: "C-1 爸媽不要吵了 / C-2 身上的瘀青 / C-3 小大人", color: C.greenDk },
    { id: "D", name: "拒學與適應困難", scenarios: "D-1 突然不來的模範生 / D-2 教室裡的火山 / D-3 消失的孩子", color: C.sky },
    { id: "E", name: "性別議題與多元性別", scenarios: "E-1 喜歡的人是同性 / E-2 不符合標準的男孩 / E-3 我覺得我不是女生", color: C.purple },
  ];
  modules.forEach((m, i) => {
    const my = 1.25 + i * 0.68;
    // Colored badge
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, {
      x: 0.6, y: my + 0.08, w: 0.5, h: 0.45,
      fill: { color: m.color }, rectRadius: 0.05
    });
    s.addText(m.id, {
      x: 0.6, y: my + 0.08, w: 0.5, h: 0.45,
      fontSize: 18, fontFace: FONT_TITLE, color: C.white, bold: true, align: "center", valign: "middle", margin: 0
    });
    s.addText(m.name, {
      x: 1.25, y: my + 0.05, w: 2.5, h: 0.3,
      fontSize: 13, fontFace: FONT_TITLE, color: C.gray800, bold: true, margin: 0
    });
    s.addText(m.scenarios, {
      x: 1.25, y: my + 0.32, w: 8, h: 0.25,
      fontSize: 10, fontFace: FONT_BODY, color: C.gray500, margin: 0
    });
    // Divider
    if (i < 5) {
      s.addShape(pres.shapes.RECTANGLE, { x: 0.6, y: my + 0.65, w: 8.8, h: 0.005, fill: { color: C.gray200 } });
    }
  });
  // Bottom note
  s.addText([
    { text: "日常情境優先：", options: { bold: true } },
    { text: "Module F 放最前面，讓新手從日常問題開始。每模組 3 個情境（初→中→進階），漸進式設計。" },
  ], {
    x: 0.6, y: 5.0, w: 8.8, h: 0.3,
    fontSize: 10, fontFace: FONT_BODY, color: C.gray500, margin: 0
  });
}

// ════════════════════════════════════════════
// SLIDE 7: 情境設計深度
// ════════════════════════════════════════════
{
  const s = addContentSlide("每個情境不只是「一段對話」", "創意性 30%");
  s.addText("以 A-1「手臂上的割痕」為範例", {
    x: 0.6, y: 1.15, w: 8.8, h: 0.3,
    fontSize: 13, fontFace: FONT_BODY, color: C.gray500, margin: 0
  });
  // Element cards
  const elements = [
    { title: "背景故事", desc: "化名、年級、轉介來源\n已知資訊、諮商地點", color: C.teal },
    { title: "人物設定", desc: "性格特質、當前狀態\n防衛模式、深層狀態", color: C.sky },
    { title: "訓練能力", desc: "傷口觀察 + 直接詢問\n+ 通報判斷", color: C.purple },
    { title: "動態規則", desc: "5+ 組 if-then 規則\n含數值變化與範例", color: C.amber },
    { title: "延伸情境", desc: "A-1b「小恩的第二次晤談」\n得分 ≥ 70 解鎖", color: C.greenDk },
  ];
  elements.forEach((e, i) => {
    const ex = 0.6 + i * 1.85;
    addCard(s, ex, 1.6, 1.65, 2.0);
    s.addShape(pres.shapes.RECTANGLE, { x: ex, y: 1.6, w: 1.65, h: 0.06, fill: { color: e.color } });
    s.addText(e.title, {
      x: ex + 0.1, y: 1.8, w: 1.45, h: 0.35,
      fontSize: 14, fontFace: FONT_TITLE, color: e.color, bold: true, margin: 0
    });
    s.addText(e.desc, {
      x: ex + 0.1, y: 2.2, w: 1.45, h: 0.9,
      fontSize: 11, fontFace: FONT_BODY, color: C.gray600, margin: 0
    });
  });
  // Branch diagram area
  addCard(s, 0.6, 3.9, 8.8, 1.3, { border: C.gray200 });
  s.addText("if-then 動態分支示意", {
    x: 0.9, y: 4.0, w: 3, h: 0.3,
    fontSize: 12, fontFace: FONT_TITLE, color: C.teal, bold: true, margin: 0
  });
  // Branch A
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 1.0, y: 4.35, w: 2.2, h: 0.35, fill: { color: C.tealLt }, rectRadius: 0.05 });
  s.addText("同理回應 → 信任 +8", { x: 1.0, y: 4.35, w: 2.2, h: 0.35, fontSize: 10, fontFace: FONT_BODY, color: C.tealDk, align: "center", valign: "middle", margin: 0 });
  s.addText("→", { x: 3.2, y: 4.35, w: 0.3, h: 0.35, fontSize: 14, color: C.gray400, align: "center", valign: "middle", margin: 0 });
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 3.5, y: 4.35, w: 2.2, h: 0.35, fill: { color: C.tealLt }, rectRadius: 0.05 });
  s.addText("個案逐漸打開心防", { x: 3.5, y: 4.35, w: 2.2, h: 0.35, fontSize: 10, fontFace: FONT_BODY, color: C.tealDk, align: "center", valign: "middle", margin: 0 });
  // Branch B
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 1.0, y: 4.8, w: 2.2, h: 0.35, fill: { color: C.amberLt }, rectRadius: 0.05 });
  s.addText("說教建議 → 信任 -5", { x: 1.0, y: 4.8, w: 2.2, h: 0.35, fontSize: 10, fontFace: FONT_BODY, color: C.gray700, align: "center", valign: "middle", margin: 0 });
  s.addText("→", { x: 3.2, y: 4.8, w: 0.3, h: 0.35, fontSize: 14, color: C.gray400, align: "center", valign: "middle", margin: 0 });
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 3.5, y: 4.8, w: 2.2, h: 0.35, fill: { color: C.amberLt }, rectRadius: 0.05 });
  s.addText("個案更加封閉退縮", { x: 3.5, y: 4.8, w: 2.2, h: 0.35, fontSize: 10, fontFace: FONT_BODY, color: C.gray700, align: "center", valign: "middle", margin: 0 });
}

// ════════════════════════════════════════════
// SLIDE 8: 動態反應引擎——隱藏數值
// ════════════════════════════════════════════
{
  const s = addContentSlide("不走固定腳本的秘密", "創意性 30%");
  s.addText("隱藏數值引擎——四個數值驅動個案即時反應", {
    x: 0.6, y: 1.15, w: 8.8, h: 0.3,
    fontSize: 13, fontFace: FONT_BODY, color: C.gray500, margin: 0
  });
  // 4 value cards
  const values = [
    { name: "信任值", en: "Trust", desc: "個案願意說多少\n防衛程度", color: C.teal },
    { name: "開放度", en: "Openness", desc: "願意透露\n核心議題的程度", color: C.sky },
    { name: "情緒強度", en: "Emotion", desc: "情緒的\n激動程度", color: C.amber },
    { name: "危機指數", en: "Crisis", desc: "當前情況的\n危險程度", color: C.red },
  ];
  values.forEach((v, i) => {
    const vx = 0.6 + i * 2.3;
    addCard(s, vx, 1.6, 2.05, 1.35);
    s.addShape(pres.shapes.OVAL, {
      x: vx + 0.7, y: 1.7, w: 0.6, h: 0.6,
      fill: { color: v.color }
    });
    s.addText(v.name, {
      x: vx, y: 2.35, w: 2.05, h: 0.3,
      fontSize: 13, fontFace: FONT_TITLE, color: C.gray800, bold: true, align: "center", margin: 0
    });
    s.addText(v.desc, {
      x: vx, y: 2.6, w: 2.05, h: 0.3,
      fontSize: 9, fontFace: FONT_BODY, color: C.gray500, align: "center", margin: 0
    });
  });
  // Flow diagram
  addCard(s, 0.6, 3.2, 8.8, 1.1);
  const flowSteps = [
    { label: "使用者回應", color: C.gray100, tc: C.gray700 },
    { label: "AI 評估引擎", color: C.tealLt, tc: C.tealDk },
    { label: "更新隱藏數值", color: C.amberLt, tc: C.gray700 },
    { label: "AI 角色扮演", color: C.dark, tc: C.white },
    { label: "個案動態反應", color: C.teal, tc: C.white },
  ];
  flowSteps.forEach((f, i) => {
    const fx = 0.8 + i * 1.75;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, {
      x: fx, y: 3.45, w: 1.5, h: 0.55,
      fill: { color: f.color }, rectRadius: 0.05
    });
    s.addText(f.label, {
      x: fx, y: 3.45, w: 1.5, h: 0.55,
      fontSize: 10, fontFace: FONT_BODY, color: f.tc, bold: true, align: "center", valign: "middle", margin: 0
    });
    if (i < 4) {
      s.addText("→", { x: fx + 1.45, y: 3.45, w: 0.35, h: 0.55, fontSize: 14, color: C.gray400, align: "center", valign: "middle", margin: 0 });
    }
  });
  // Example deltas
  s.addText([
    { text: "準確同理反映：", options: { bold: true, color: C.tealDk } },
    { text: "信任 +8，開放 +5　　", options: { color: C.gray600 } },
    { text: "過早追問細節：", options: { bold: true, color: C.amber } },
    { text: "信任 -5，情緒 +5　　", options: { color: C.gray600 } },
    { text: "說教給建議：", options: { bold: true, color: C.red } },
    { text: "信任 -5，開放 -3", options: { color: C.gray600 } },
  ], {
    x: 0.6, y: 4.55, w: 8.8, h: 0.35,
    fontSize: 11, fontFace: FONT_BODY, margin: 0
  });
}

// ════════════════════════════════════════════
// SLIDE 9: 動態反應引擎——閾值效果
// ════════════════════════════════════════════
{
  const s = addContentSlide("數值如何改變個案行為？", "創意性 30%");
  // Trust level table
  const trustLevels = [
    { range: "0-20", label: "極低", desc: "抗拒、想離開「我可以走了嗎？」", pct: 20, color: C.red },
    { range: "21-40", label: "低", desc: "防衛、敷衍「嗯」「不知道」", pct: 40, color: C.orange },
    { range: "41-60", label: "中", desc: "願意多說、敏感話題仍退縮", pct: 60, color: C.amber },
    { range: "61-80", label: "高", desc: "主動分享、展現真實情緒", pct: 80, color: C.teal },
    { range: "81-100", label: "極高", desc: "充分信任、可討論核心議題", pct: 100, color: C.greenDk },
  ];
  trustLevels.forEach((t, i) => {
    const ty = 1.3 + i * 0.52;
    // bar background
    s.addShape(pres.shapes.RECTANGLE, { x: 0.6, y: ty, w: 4.5, h: 0.42, fill: { color: C.gray100 } });
    // filled bar
    s.addShape(pres.shapes.RECTANGLE, { x: 0.6, y: ty, w: 4.5 * (t.pct / 100), h: 0.42, fill: { color: t.color }, transparency: 20 });
    s.addText(t.range, { x: 0.7, y: ty, w: 0.7, h: 0.42, fontSize: 11, fontFace: FONT_TITLE, color: C.gray800, bold: true, valign: "middle", margin: 0 });
    s.addText(t.label, { x: 1.4, y: ty, w: 0.6, h: 0.42, fontSize: 11, fontFace: FONT_BODY, color: C.gray600, valign: "middle", margin: 0 });
    s.addText(t.desc, { x: 2.1, y: ty, w: 2.9, h: 0.42, fontSize: 10, fontFace: FONT_BODY, color: C.gray700, valign: "middle", margin: 0 });
  });
  // Right side: path comparison
  addCard(s, 5.5, 1.2, 4.0, 3.7);
  s.addText("同一情境・兩條路徑", {
    x: 5.7, y: 1.35, w: 3.6, h: 0.3,
    fontSize: 14, fontFace: FONT_TITLE, color: C.teal, bold: true, margin: 0
  });
  // Path A
  s.addShape(pres.shapes.RECTANGLE, { x: 5.7, y: 1.8, w: 3.6, h: 0.06, fill: { color: C.teal } });
  s.addText("路徑 A：同理回應", { x: 5.7, y: 1.9, w: 3.6, h: 0.25, fontSize: 12, fontFace: FONT_TITLE, color: C.tealDk, bold: true, margin: 0 });
  s.addText("信任上升 → 打開心防\n→ 揭露核心議題", { x: 5.7, y: 2.15, w: 3.6, h: 0.55, fontSize: 11, fontFace: FONT_BODY, color: C.gray600, margin: 0 });
  // Path B
  s.addShape(pres.shapes.RECTANGLE, { x: 5.7, y: 2.9, w: 3.6, h: 0.06, fill: { color: C.amber } });
  s.addText("路徑 B：說教回應", { x: 5.7, y: 3.0, w: 3.6, h: 0.25, fontSize: 12, fontFace: FONT_TITLE, color: C.amber, bold: true, margin: 0 });
  s.addText("信任下降 → 更加封閉\n→ 要求離開", { x: 5.7, y: 3.25, w: 3.6, h: 0.55, fontSize: 11, fontFace: FONT_BODY, color: C.gray600, margin: 0 });
  s.addText("（此頁建議搭配數值面板截圖）", {
    x: 5.5, y: 4.5, w: 4.0, h: 0.25,
    fontSize: 10, fontFace: FONT_BODY, color: C.gray400, italic: true, align: "center", margin: 0
  });
}

// ════════════════════════════════════════════
// SLIDE 10: 教練模式
// ════════════════════════════════════════════
{
  const s = addContentSlide("像有督導在旁邊的練習體驗", "創意性 30%");
  // Left side: feature description
  s.addText([
    { text: "一鍵開關", options: { bold: true, breakLine: true, fontSize: 14 } },
    { text: "在情境簡報頁即可切換\n", options: { fontSize: 12, breakLine: true } },
    { text: "\n", options: { fontSize: 6, breakLine: true } },
    { text: "即時引導", options: { bold: true, breakLine: true, fontSize: 14 } },
    { text: "每回合顯示教練提示區塊\n", options: { fontSize: 12, breakLine: true } },
    { text: "\n", options: { fontSize: 6, breakLine: true } },
    { text: "不給答案", options: { bold: true, breakLine: true, fontSize: 14 } },
    { text: "提供方向，引導思考", options: { fontSize: 12 } },
  ], {
    x: 0.6, y: 1.3, w: 3.8, h: 2.5,
    fontFace: FONT_BODY, color: C.gray700, margin: 0, paraSpaceAfter: 2
  });
  // Right: coach hint mockup
  addCard(s, 4.8, 1.2, 4.7, 2.4, { border: C.amberLt });
  s.addShape(pres.shapes.RECTANGLE, { x: 4.8, y: 1.2, w: 4.7, h: 0.45, fill: { color: C.amberLt } });
  s.addText("教練提示", {
    x: 5.0, y: 1.25, w: 3, h: 0.35,
    fontSize: 14, fontFace: FONT_TITLE, color: C.amber, bold: true, margin: 0
  });
  s.addText("小恩的回應顯示她正在測試你——\n她問「你會告訴我媽嗎？」\n不是在問保密的規定，而是在確認你值不值得信任。\n\n建議：先回應她的擔心，再說明保密原則。", {
    x: 5.0, y: 1.7, w: 4.3, h: 1.7,
    fontSize: 12, fontFace: FONT_BODY, color: C.gray700, margin: 0
  });
  // Bottom: target audience
  addCard(s, 0.6, 4.1, 4.3, 1.0);
  s.addShape(pres.shapes.OVAL, { x: 0.8, y: 4.25, w: 0.5, h: 0.5, fill: { color: C.tealLt } });
  s.addText("新手教師", { x: 1.4, y: 4.25, w: 1.5, h: 0.25, fontSize: 12, fontFace: FONT_TITLE, color: C.tealDk, bold: true, margin: 0 });
  s.addText("建議開啟，獲得即時指引", { x: 1.4, y: 4.55, w: 3, h: 0.25, fontSize: 11, fontFace: FONT_BODY, color: C.gray600, margin: 0 });

  addCard(s, 5.3, 4.1, 4.3, 1.0);
  s.addShape(pres.shapes.OVAL, { x: 5.5, y: 4.25, w: 0.5, h: 0.5, fill: { color: C.amberLt } });
  s.addText("有經驗教師", { x: 6.1, y: 4.25, w: 1.8, h: 0.25, fontSize: 12, fontFace: FONT_TITLE, color: C.amber, bold: true, margin: 0 });
  s.addText("建議關閉，沉浸式挑戰", { x: 6.1, y: 4.55, w: 3, h: 0.25, fontSize: 11, fontFace: FONT_BODY, color: C.gray600, margin: 0 });
}

// ════════════════════════════════════════════
// SLIDE 11: ActionTag 輔導行為即時分類
// ════════════════════════════════════════════
{
  const s = addContentSlide("每句話都是一次學習機會", "創意性 30%");
  s.addText("ActionTag — 即時分類使用者每句話的輔導行為類型（v2 新增功能）", {
    x: 0.6, y: 1.15, w: 8.8, h: 0.3,
    fontSize: 12, fontFace: FONT_BODY, color: C.gray500, margin: 0
  });
  // 3 category cards
  const categories = [
    { title: "正面技巧", tags: "同理反映・開放式提問\n情感反映・正常化\n沉默尊重・鼓勵支持", color: C.teal, bg: C.tealLt },
    { title: "中性行為", tags: "封閉式提問・資訊提供\n摘要・探索・澄清", color: C.gray600, bg: C.gray100 },
    { title: "需改進", tags: "說教・標籤化\n過早建議・轉移話題", color: C.amber, bg: C.amberLt },
  ];
  categories.forEach((c, i) => {
    const cx = 0.6 + i * 3.15;
    addCard(s, cx, 1.6, 2.9, 2.0);
    s.addShape(pres.shapes.RECTANGLE, { x: cx, y: 1.6, w: 2.9, h: 0.5, fill: { color: c.bg } });
    s.addText(c.title, {
      x: cx, y: 1.6, w: 2.9, h: 0.5,
      fontSize: 16, fontFace: FONT_TITLE, color: c.color, bold: true, align: "center", valign: "middle", margin: 0
    });
    s.addText(c.tags, {
      x: cx + 0.2, y: 2.2, w: 2.5, h: 1.2,
      fontSize: 12, fontFace: FONT_BODY, color: C.gray600, align: "center", margin: 0
    });
  });
  // Core value message
  addCard(s, 0.6, 3.9, 8.8, 1.2, { border: C.tealLt });
  s.addText("核心價值", {
    x: 0.9, y: 4.05, w: 2, h: 0.3,
    fontSize: 14, fontFace: FONT_TITLE, color: C.teal, bold: true, margin: 0
  });
  s.addText("不只是事後回饋，而是「邊做邊學」——讓使用者在互動過程中就意識到自己的輔導行為模式。\n每次發送訊息後，對話氣泡下方即時顯示行為標籤，即時知道自己用了哪種輔導技巧。", {
    x: 0.9, y: 4.35, w: 8.2, h: 0.6,
    fontSize: 12, fontFace: FONT_BODY, color: C.gray600, margin: 0
  });
}

// ════════════════════════════════════════════
// SLIDE 12: 回饋報告系統（上）
// ════════════════════════════════════════════
{
  const s = addContentSlide("像資深督導一樣的回饋", "實踐成效 30% + 完成度 40%");
  // 6 dimensions as 2x3 grid
  const dims = [
    { num: "1", name: "關係建立與同理心" },
    { num: "2", name: "提問與探索技巧" },
    { num: "3", name: "危機評估能力" },
    { num: "4", name: "專業倫理判斷" },
    { num: "5", name: "整體晤談架構" },
    { num: "6", name: "多元系統合作" },
  ];
  dims.forEach((d, i) => {
    const col = i % 3;
    const row = Math.floor(i / 3);
    const dx = 0.6 + col * 3.1;
    const dy = 1.25 + row * 0.85;
    addCard(s, dx, dy, 2.85, 0.7);
    s.addShape(pres.shapes.OVAL, {
      x: dx + 0.1, y: dy + 0.12, w: 0.45, h: 0.45,
      fill: { color: C.teal }
    });
    s.addText(d.num, {
      x: dx + 0.1, y: dy + 0.12, w: 0.45, h: 0.45,
      fontSize: 16, fontFace: FONT_TITLE, color: C.white, bold: true, align: "center", valign: "middle", margin: 0
    });
    s.addText(d.name, {
      x: dx + 0.65, y: dy, w: 2.05, h: 0.7,
      fontSize: 13, fontFace: FONT_BODY, color: C.gray700, bold: true, valign: "middle", margin: 0
    });
  });
  // Report features
  s.addText("報告特色", {
    x: 0.6, y: 3.2, w: 2, h: 0.35,
    fontSize: 16, fontFace: FONT_TITLE, color: C.teal, bold: true, margin: 0
  });
  const features = [
    "具體引用使用者原話分析，不泛泛而談",
    "三明治法則：肯定優點 → 具體建議 → 鼓勵成長",
    "每個「可改進處」附 1-2 個替代說法建議",
    "隱藏數值變化摘要，清楚看到關鍵轉折點",
  ];
  s.addText(features.map((f, i) => ({
    text: f,
    options: { bullet: true, breakLine: i < features.length - 1, fontSize: 12 }
  })), {
    x: 0.6, y: 3.6, w: 8.8, h: 1.6,
    fontFace: FONT_BODY, color: C.gray700, paraSpaceAfter: 6, margin: 0
  });
}

// ════════════════════════════════════════════
// SLIDE 13: 回饋報告系統（下）
// ════════════════════════════════════════════
{
  const s = addContentSlide("回饋報告實際畫面", "實踐成效 30% + 完成度 40%");
  // Mockup of report sections
  const sections = [
    { icon: "📌", title: "演練資訊", desc: "情境名稱、難度、回合數", y: 1.2 },
    { icon: "🎯", title: "核心能力評量", desc: "六大向度量化評分（0-100）", y: 1.95 },
    { icon: "⭐", title: "你做得很好的地方", desc: "引用原話：「聽起來你覺得...」→ 信任值 +8", y: 2.7 },
    { icon: "🔧", title: "可以更好的地方", desc: "「你不要想太多」→ 建議改為更同理的說法", y: 3.45 },
    { icon: "📚", title: "知識補給站", desc: "弱項對應的專業知識補充", y: 4.2 },
  ];
  sections.forEach((sec) => {
    addCard(s, 0.6, sec.y, 5.5, 0.65);
    s.addText(sec.icon + " " + sec.title, {
      x: 0.8, y: sec.y + 0.05, w: 2.5, h: 0.28,
      fontSize: 13, fontFace: FONT_TITLE, color: C.teal, bold: true, margin: 0
    });
    s.addText(sec.desc, {
      x: 0.8, y: sec.y + 0.33, w: 5, h: 0.25,
      fontSize: 10, fontFace: FONT_BODY, color: C.gray600, margin: 0
    });
  });
  // Right side: chart area placeholder
  addCard(s, 6.4, 1.2, 3.2, 3.7, { border: C.gray200 });
  s.addText("📈 數值變化趨勢圖", {
    x: 6.6, y: 1.4, w: 2.8, h: 0.3,
    fontSize: 13, fontFace: FONT_TITLE, color: C.teal, bold: true, margin: 0
  });
  // Fake chart bars
  const bars = [
    { label: "信任", val: 0.72, color: C.teal },
    { label: "開放", val: 0.6, color: C.sky },
    { label: "情緒", val: 0.45, color: C.amber },
    { label: "危機", val: 0.3, color: C.red },
  ];
  bars.forEach((b, i) => {
    const by = 1.9 + i * 0.65;
    s.addText(b.label, { x: 6.6, y: by, w: 0.7, h: 0.35, fontSize: 10, fontFace: FONT_BODY, color: C.gray600, valign: "middle", margin: 0 });
    s.addShape(pres.shapes.RECTANGLE, { x: 7.3, y: by + 0.05, w: 2.0, h: 0.25, fill: { color: C.gray100 } });
    s.addShape(pres.shapes.RECTANGLE, { x: 7.3, y: by + 0.05, w: 2.0 * b.val, h: 0.25, fill: { color: b.color } });
    s.addText(Math.round(b.val * 100).toString(), { x: 7.3 + 2.0 * b.val + 0.05, y: by, w: 0.4, h: 0.35, fontSize: 9, fontFace: FONT_BODY, color: C.gray500, valign: "middle", margin: 0 });
  });
  s.addText("（建議用系統實際截圖替換此示意圖）", {
    x: 6.4, y: 4.5, w: 3.2, h: 0.25,
    fontSize: 9, fontFace: FONT_BODY, color: C.gray400, italic: true, align: "center", margin: 0
  });
}

// ════════════════════════════════════════════
// SLIDE 14: 安全機制與倫理防護
// ════════════════════════════════════════════
{
  const s = addContentSlide("教育工具的安全底線", "實踐成效 30%");
  const mechanisms = [
    { title: "內容過濾", desc: "專用 sanitize 模組，確保 AI 輸出符合教育場域規範", color: C.teal },
    { title: "教育情境宣告", desc: "系統 prompt 明確標註教育訓練用途，通過 Gemini 安全審查", color: C.sky },
    { title: "倫理紅線提醒", desc: "涉及通報義務時若使用者承諾完全保密，觸發專業倫理提醒", color: C.amber },
    { title: "情緒安全閥", desc: "個案情緒值過高時，改以暗示性描述讓使用者有介入機會", color: C.purple },
    { title: "API 速率限制", desc: "每 IP 每分鐘 30 次請求上限，防止濫用", color: C.gray600 },
    { title: "安全 Headers", desc: "X-Frame-Options、X-Content-Type-Options 等防護", color: C.gray600 },
    { title: "免責聲明", desc: "報告底部附上「本系統為教育訓練用途」聲明", color: C.gray600 },
  ];
  mechanisms.forEach((m, i) => {
    const my = 1.2 + i * 0.56;
    s.addShape(pres.shapes.RECTANGLE, { x: 0.6, y: my, w: 0.08, h: 0.45, fill: { color: m.color } });
    s.addText(m.title, {
      x: 0.85, y: my, w: 2.0, h: 0.45,
      fontSize: 13, fontFace: FONT_TITLE, color: C.gray800, bold: true, valign: "middle", margin: 0
    });
    s.addText(m.desc, {
      x: 2.9, y: my, w: 6.5, h: 0.45,
      fontSize: 11, fontFace: FONT_BODY, color: C.gray600, valign: "middle", margin: 0
    });
    if (i < 6) {
      s.addShape(pres.shapes.RECTANGLE, { x: 0.6, y: my + 0.5, w: 8.8, h: 0.005, fill: { color: C.gray200 } });
    }
  });
  // Bottom summary
  addCard(s, 0.6, 5.0, 8.8, 0.45, { fill: C.tealXlt });
  s.addText("全 36 個情境（6 模組 × 6 角色）100% 通過 Gemini 內容安全審查", {
    x: 0.6, y: 5.0, w: 8.8, h: 0.45,
    fontSize: 12, fontFace: FONT_BODY, color: C.tealDk, bold: true, align: "center", valign: "middle", margin: 0
  });
}

// ════════════════════════════════════════════
// SLIDE 15: 臺灣在地化設計
// ════════════════════════════════════════════
{
  const s = addContentSlide("為臺灣教育現場量身打造", "完成度及可推廣性 40%");
  const items = [
    { aspect: "法規", detail: "《學生輔導法》三級制\n《兒少權法》第 53 條通報義務\n《性別平等教育法》", color: C.teal },
    { aspect: "語言", detail: "臺灣國中小學生真實口語\n「蛤，幹嘛？」「隨便啊」\n「我沒有怎樣啊」", color: C.sky },
    { aspect: "資源", detail: "1925 安心專線\n113 保護專線\n1953 反霸凌專線", color: C.amber },
    { aspect: "學校", detail: "輔導室、導師轉介\n校安通報、三級輔導體制\nIEP 會議", color: C.purple },
    { aspect: "情境", detail: "臺灣校園高頻挑戰\n割腕、霸凌、家暴\n中輟、性別議題", color: C.red },
    { aspect: "介面", detail: "全繁體中文介面\n符合臺灣教師\n使用習慣", color: C.greenDk },
  ];
  items.forEach((item, i) => {
    const col = i % 3;
    const row = Math.floor(i / 3);
    const ix = 0.6 + col * 3.1;
    const iy = 1.2 + row * 2.0;
    addCard(s, ix, iy, 2.85, 1.8);
    s.addShape(pres.shapes.OVAL, {
      x: ix + 1.05, y: iy + 0.15, w: 0.7, h: 0.7,
      fill: { color: item.color }
    });
    s.addText(item.aspect, {
      x: ix + 1.05, y: iy + 0.15, w: 0.7, h: 0.7,
      fontSize: 14, fontFace: FONT_TITLE, color: C.white, bold: true, align: "center", valign: "middle", margin: 0
    });
    s.addText(item.detail, {
      x: ix + 0.15, y: iy + 0.95, w: 2.55, h: 0.75,
      fontSize: 10, fontFace: FONT_BODY, color: C.gray600, align: "center", margin: 0
    });
  });
}

// ════════════════════════════════════════════
// SLIDE 16: 技術實作說明
// ════════════════════════════════════════════
{
  const s = addContentSlide("全端 AI 應用的技術深度", "加分項：技術深度 3 分");
  // Architecture layers
  const archLayers = [
    { title: "前端", items: "TailwindCSS v4 + shadcn/ui\nZustand 狀態管理\nMotion 動畫 + Recharts 圖表", color: C.sky },
    { title: "AI 引擎層", items: "Vercel AI SDK + Google Gemini\n評估引擎 + 角色扮演引擎\n回饋生成 + 內容過濾", color: C.teal },
    { title: "後端 API", items: "POST /api/evaluate\nPOST /api/chat (streaming)\nPOST /api/feedback", color: C.purple },
    { title: "部署", items: "Vercel 雲端 (CDN + Edge)\n速率限制 30 req/min/IP\n安全 Headers", color: C.dark },
  ];
  archLayers.forEach((l, i) => {
    const lx = 0.6 + i * 2.35;
    addCard(s, lx, 1.2, 2.1, 2.4);
    s.addShape(pres.shapes.RECTANGLE, { x: lx, y: 1.2, w: 2.1, h: 0.5, fill: { color: l.color } });
    s.addText(l.title, {
      x: lx, y: 1.2, w: 2.1, h: 0.5,
      fontSize: 14, fontFace: FONT_TITLE, color: C.white, bold: true, align: "center", valign: "middle", margin: 0
    });
    s.addText(l.items, {
      x: lx + 0.1, y: 1.8, w: 1.9, h: 1.6,
      fontSize: 10, fontFace: FONT_BODY, color: C.gray600, margin: 0
    });
  });
  // Tech highlights
  s.addText("技術亮點", {
    x: 0.6, y: 3.8, w: 2, h: 0.3,
    fontSize: 14, fontFace: FONT_TITLE, color: C.teal, bold: true, margin: 0
  });
  const techHighlights = [
    "雙重 AI 管線：每回合先「評估」再「角色扮演」，確保反應一致性",
    "Streaming 輸出：角色扮演回應逐字顯示，體驗更自然",
    "15 種 ActionTag 即時分類：AI 同時評估輔導行為類型",
    "36 個情境全通過 Gemini 內容安全審查（100% pass rate）",
  ];
  s.addText(techHighlights.map((h, i) => ({
    text: h,
    options: { bullet: true, breakLine: i < techHighlights.length - 1, fontSize: 11 }
  })), {
    x: 0.6, y: 4.15, w: 8.8, h: 1.1,
    fontFace: FONT_BODY, color: C.gray700, paraSpaceAfter: 4, margin: 0
  });
}

// ════════════════════════════════════════════
// SLIDE 17: 操作示範截圖
// ════════════════════════════════════════════
{
  const s = addContentSlide("實際操作畫面", "完成度及可推廣性 40%");
  // Screenshot specs — place images in ./screenshots/ directory
  // Filenames: 01-scenarios.png, 02-briefing.png, 03-chat.png, 04-feedback.png
  const screenshots = [
    { title: "情境選擇", desc: "六大模組篩選\n情境卡片・難度星級", file: "01-scenarios.png", x: 0.6, y: 1.2, w: 4.3, h: 1.9 },
    { title: "情境簡報", desc: "背景資訊\n教練模式開關", file: "02-briefing.png", x: 5.1, y: 1.2, w: 4.3, h: 1.9 },
    { title: "互動對話", desc: "個案氣泡・ActionTag\n教練提示・數值面板", file: "03-chat.png", x: 0.6, y: 3.3, w: 4.3, h: 1.9 },
    { title: "回饋報告", desc: "六維能力評量\n數值變化圖表", file: "04-feedback.png", x: 5.1, y: 3.3, w: 4.3, h: 1.9 },
  ];
  screenshots.forEach((sc) => {
    const imgPath = tryImage(sc.file);
    if (imgPath) {
      // Real screenshot available — embed it with a thin border
      s.addImage({
        path: imgPath,
        x: sc.x, y: sc.y, w: sc.w, h: sc.h,
        sizing: { type: "contain", w: sc.w, h: sc.h },
      });
      s.addShape(pres.shapes.RECTANGLE, {
        x: sc.x, y: sc.y, w: sc.w, h: sc.h,
        fill: { type: "none" },
        line: { color: C.gray200, width: 0.5 }
      });
      // Title label at bottom
      s.addShape(pres.shapes.RECTANGLE, {
        x: sc.x, y: sc.y + sc.h - 0.3, w: sc.w, h: 0.3,
        fill: { color: C.dark }, transparency: 30
      });
      s.addText(sc.title, {
        x: sc.x, y: sc.y + sc.h - 0.3, w: sc.w, h: 0.3,
        fontSize: 11, fontFace: FONT_TITLE, color: C.white, bold: true, align: "center", valign: "middle", margin: 0
      });
    } else {
      // Placeholder — no screenshot file found
      s.addShape(pres.shapes.RECTANGLE, {
        x: sc.x, y: sc.y, w: sc.w, h: sc.h,
        fill: { color: C.gray100 },
        line: { color: C.gray300, width: 1, dashType: "dash" }
      });
      s.addText(sc.title, {
        x: sc.x, y: sc.y + sc.h / 2 - 0.4, w: sc.w, h: 0.35,
        fontSize: 16, fontFace: FONT_TITLE, color: C.gray500, bold: true, align: "center", margin: 0
      });
      s.addText(sc.desc + "\n\n（請將截圖存至 screenshots/" + sc.file + "）", {
        x: sc.x, y: sc.y + sc.h / 2 - 0.05, w: sc.w, h: 0.8,
        fontSize: 10, fontFace: FONT_BODY, color: C.gray400, align: "center", margin: 0
      });
    }
  });
  // Source URLs reference
  s.addText("截圖來源：https://web-lake-two-21.vercel.app", {
    x: 0.6, y: 5.35, w: 4, h: 0.2,
    fontSize: 8, fontFace: FONT_BODY, color: C.gray400, margin: 0
  });
}

// ════════════════════════════════════════════
// SLIDE 18: 可推廣性
// ════════════════════════════════════════════
{
  const s = addContentSlide("打開瀏覽器，馬上開始", "完成度及可推廣性 40%");
  // Big callout
  addCard(s, 0.6, 1.2, 8.8, 0.7, { fill: C.tealXlt });
  s.addText("使用方式只要 1 步：打開網址 → 開始使用（無需登入、無需安裝）", {
    x: 0.6, y: 1.2, w: 8.8, h: 0.7,
    fontSize: 15, fontFace: FONT_BODY, color: C.tealDk, bold: true, align: "center", valign: "middle", margin: 0
  });
  // Advantages
  const advantages = [
    { label: "零門檻", desc: "電腦、平板、手機都能用" },
    { label: "免費使用", desc: "不需付費帳號" },
    { label: "即開即用", desc: "無需安裝、設定、帳號" },
    { label: "可擴充", desc: "模組化設計，可新增情境" },
  ];
  advantages.forEach((a, i) => {
    const ax = 0.6 + i * 2.35;
    addCard(s, ax, 2.1, 2.1, 0.9);
    s.addText(a.label, { x: ax + 0.1, y: 2.2, w: 1.9, h: 0.3, fontSize: 14, fontFace: FONT_TITLE, color: C.teal, bold: true, margin: 0 });
    s.addText(a.desc, { x: ax + 0.1, y: 2.5, w: 1.9, h: 0.3, fontSize: 11, fontFace: FONT_BODY, color: C.gray600, margin: 0 });
  });
  // Dual-version comparison table
  s.addText("雙版本互補・雙軌並行", {
    x: 0.6, y: 3.2, w: 4, h: 0.35,
    fontSize: 14, fontFace: FONT_TITLE, color: C.dark, bold: true, margin: 0
  });
  // Table header
  s.addShape(pres.shapes.RECTANGLE, { x: 0.6, y: 3.6, w: 8.8, h: 0.4, fill: { color: C.dark } });
  s.addText("", { x: 0.6, y: 3.6, w: 2.0, h: 0.4, fontSize: 11, fontFace: FONT_TITLE, color: C.white, bold: true, align: "center", valign: "middle", margin: 0 });
  s.addText("Web App", { x: 2.6, y: 3.6, w: 3.4, h: 0.4, fontSize: 11, fontFace: FONT_TITLE, color: C.white, bold: true, align: "center", valign: "middle", margin: 0 });
  s.addText("Custom GPT", { x: 6.0, y: 3.6, w: 3.4, h: 0.4, fontSize: 11, fontFace: FONT_TITLE, color: C.white, bold: true, align: "center", valign: "middle", margin: 0 });
  // Table rows
  const compRows = [
    { item: "定位", webapp: "開箱即用的練習工具", gpt: "可自訂的教學平台" },
    { item: "適合", webapp: "個人練習、研習體驗", gpt: "學校自建、師培課程" },
    { item: "門檻", webapp: "免費、免登入", gpt: "需 ChatGPT Plus" },
    { item: "彈性", webapp: "18 個標準情境", gpt: "教師自行新增/修改情境" },
  ];
  compRows.forEach((r, i) => {
    const ry = 4.0 + i * 0.35;
    const bg = i % 2 === 0 ? C.gray50 : C.white;
    s.addShape(pres.shapes.RECTANGLE, { x: 0.6, y: ry, w: 8.8, h: 0.35, fill: { color: bg } });
    s.addText(r.item, { x: 0.6, y: ry, w: 2.0, h: 0.35, fontSize: 10, fontFace: FONT_BODY, color: C.gray700, bold: true, align: "center", valign: "middle", margin: 0 });
    s.addText(r.webapp, { x: 2.6, y: ry, w: 3.4, h: 0.35, fontSize: 10, fontFace: FONT_BODY, color: C.tealDk, bold: true, align: "center", valign: "middle", margin: 0 });
    s.addText(r.gpt, { x: 6.0, y: ry, w: 3.4, h: 0.35, fontSize: 10, fontFace: FONT_BODY, color: C.purple, align: "center", valign: "middle", margin: 0 });
  });
}

// ════════════════════════════════════════════
// SLIDE 19: 合作教師回饋
// ════════════════════════════════════════════
{
  const s = addContentSlide("來自教育現場的聲音", "加分項：已成為教師參考資源 2 分");
  // Teacher feedback (simulated - replace with real feedback)
  addCard(s, 0.6, 1.2, 5.5, 3.8, { border: C.gray200 });
  s.addText("合作教師回饋", {
    x: 0.9, y: 1.35, w: 4.8, h: 0.3,
    fontSize: 14, fontFace: FONT_TITLE, color: C.teal, bold: true, margin: 0
  });
  // Simulated feedback text (~270 chars) — REPLACE with real teacher feedback
  s.addText(
    "身為國中專任輔導教師（年資 3 年），我試用了「學習動機低落」與「手臂上的割痕」兩個情境。" +
    "最驚豔的是個案反應的真實感——虛擬學生不像一般 AI 那樣「配合」，而是會根據我的回應展現不同的防衛與信任。" +
    "當我過早追問割傷原因時，小恩真的退縮了，跟真實晤談非常接近。\n\n" +
    "每句話下方的輔導行為標籤讓我即時覺察自己用了「說教」還是「同理反映」。" +
    "教練模式也很實用——不直接給答案，而是引導方向思考，像有督導在旁邊。" +
    "回饋報告引用了我的原話分析，不是泛泛的評語。\n\n" +
    "系統操作直覺，打開網頁就能用。建議未來可增加親師溝通情境。" +
    "整體而言，非常適合新手輔導教師，我已推薦給學校同事。",
    {
      x: 0.9, y: 1.7, w: 4.8, h: 2.7,
      fontSize: 10.5, fontFace: FONT_BODY, color: C.gray700, margin: 0, lineSpacingMultiple: 1.15
    }
  );
  // Teacher attribution — REPLACE with real teacher info
  s.addText("——（模擬資料，待替換為真實教師姓名）、○○國中、專任輔導教師", {
    x: 0.9, y: 4.45, w: 4.8, h: 0.3,
    fontSize: 10, fontFace: FONT_BODY, color: C.gray400, italic: true, margin: 0
  });
  // Right side: quantitative stats (simulated — REPLACE with real data)
  addCard(s, 6.4, 1.2, 3.2, 3.8);
  s.addText("量化指標", {
    x: 6.6, y: 1.4, w: 2.8, h: 0.3,
    fontSize: 14, fontFace: FONT_TITLE, color: C.teal, bold: true, margin: 0
  });
  const stats = [
    { label: "試用教師", value: "2 位", y: 1.9 },
    { label: "平均滿意度", value: "8.5 / 10", y: 2.6 },
    { label: "推薦意願", value: "100%", y: 3.3 },
  ];
  stats.forEach((st) => {
    s.addText(st.label, { x: 6.6, y: st.y, w: 2.8, h: 0.25, fontSize: 11, fontFace: FONT_BODY, color: C.gray500, margin: 0 });
    s.addText(st.value, { x: 6.6, y: st.y + 0.25, w: 2.8, h: 0.4, fontSize: 24, fontFace: FONT_TITLE, color: C.teal, bold: true, margin: 0 });
  });
  s.addText("⚠ 模擬數據，待替換為實際試用結果", {
    x: 6.4, y: 4.5, w: 3.2, h: 0.25,
    fontSize: 8, fontFace: FONT_BODY, color: C.amber, italic: true, align: "center", margin: 0
  });
}

// ════════════════════════════════════════════
// SLIDE 20: 未來展望
// ════════════════════════════════════════════
{
  const s = addContentSlide("下一步", "");
  // 3 timeline columns
  const roadmap = [
    {
      phase: "短期優化", color: C.teal,
      items: [
        "新增更多情境模組",
        "（特教、師生衝突、生涯輔導）",
        "收集教師回饋優化反應規則",
        "PWA 支援，手機桌面安裝",
      ]
    },
    {
      phase: "中期發展", color: C.sky,
      items: [
        "發展為師培課程標準訓練工具",
        "與各縣市輔諮中心合作推廣",
        "教師社群共創情境資料庫",
        "回饋報告匯出 PDF",
      ]
    },
    {
      phase: "長期願景", color: C.purple,
      items: [
        "結合語音互動",
        "模擬更真實的晤談體驗",
        "開發多語言版本",
        "成為輔導教師培訓標準配備",
      ]
    },
  ];
  roadmap.forEach((r, i) => {
    const rx = 0.6 + i * 3.15;
    addCard(s, rx, 1.2, 2.9, 3.8);
    s.addShape(pres.shapes.RECTANGLE, { x: rx, y: 1.2, w: 2.9, h: 0.55, fill: { color: r.color } });
    s.addText(r.phase, {
      x: rx, y: 1.2, w: 2.9, h: 0.55,
      fontSize: 16, fontFace: FONT_TITLE, color: C.white, bold: true, align: "center", valign: "middle", margin: 0
    });
    s.addText(r.items.map((item, j) => ({
      text: item,
      options: { bullet: true, breakLine: j < r.items.length - 1, fontSize: 11 }
    })), {
      x: rx + 0.15, y: 1.9, w: 2.6, h: 2.8,
      fontFace: FONT_BODY, color: C.gray700, paraSpaceAfter: 6, margin: 0
    });
  });
}

// ════════════════════════════════════════════
// SLIDE 21: 總結
// ════════════════════════════════════════════
{
  const s = addDarkSlide();
  // Title
  s.addText("輔你同行｜CounselorSim", {
    x: 0.8, y: 0.5, w: 8.4, h: 0.6,
    fontSize: 32, fontFace: FONT_TITLE, color: C.white, bold: true, margin: 0
  });
  s.addText("在面對真實孩子之前，先在這裡安心練習", {
    x: 0.8, y: 1.1, w: 8.4, h: 0.4,
    fontSize: 16, fontFace: FONT_BODY, color: C.tealLt, italic: true, margin: 0
  });
  // Key points
  const keyPoints = [
    { icon: "🎯", text: "6 大模組 × 18 個情境" },
    { icon: "🔄", text: "動態反應引擎，不走固定腳本" },
    { icon: "🏷", text: "15 種行為分類，邊做邊學" },
    { icon: "📊", text: "結構化回饋報告，精準提升能力" },
    { icon: "🛡", text: "完善的安全機制與倫理防護" },
    { icon: "🌐", text: "免費使用，打開瀏覽器即可開始" },
  ];
  keyPoints.forEach((kp, i) => {
    s.addText(kp.icon + "  " + kp.text, {
      x: 1.2, y: 1.75 + i * 0.4, w: 7, h: 0.35,
      fontSize: 14, fontFace: FONT_BODY, color: C.gray300, margin: 0
    });
  });
  // Tagline
  s.addText("「每一次練習，都將化為真實教室裡的溫柔力量。」", {
    x: 0.8, y: 4.0, w: 8.4, h: 0.5,
    fontSize: 16, fontFace: FONT_BODY, color: C.white, italic: true, align: "center", margin: 0
  });
  // Footer info
  s.addText([
    { text: "系統網址：https://web-lake-two-21.vercel.app", options: { breakLine: true } },
    { text: "參賽者：（姓名）｜聯絡信箱：（email）", options: {} },
  ], {
    x: 0.8, y: 4.6, w: 8.4, h: 0.5,
    fontSize: 11, fontFace: FONT_BODY, color: C.gray400, align: "center", margin: 0
  });
}

// ── Write file ──
const outputPath = process.argv[2] || "C:\\AITEST\\CounselorSim\\開發資料\\競賽材料\\輔你同行_參賽簡報.pptx";
pres.writeFile({ fileName: outputPath })
  .then(() => console.log("PPTX saved to: " + outputPath))
  .catch(err => console.error("Error:", err));
