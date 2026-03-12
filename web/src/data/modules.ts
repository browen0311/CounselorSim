import type { Module } from '@/types/scenario'

export const MODULES: Module[] = [
  // ─── 日常校園議題（入門推薦）───
  {
    id: 'G',
    name: '學習適應與人際成長',
    description: '面對考試焦慮、友誼變化、轉學適應、生涯選擇等日常校園議題，練習基本的傾聽與關係建立技巧。',
    icon: '🅶',
    color: '#14b8a6',
    scenarios: ['G-1', 'G-2', 'G-3', 'G-4', 'G-5', 'G-6', 'G-7', 'G-8', 'G-9'],
  },
  {
    id: 'F',
    name: '日常行為與生活適應',
    description: '面對學習動機低落、手機依賴、不服管教等日常行為議題，練習理解行為背後的需求與動機。',
    icon: '🅵',
    color: '#ec4899',
    scenarios: ['F-1', 'F-2', 'F-3'],
  },
  // ─── 中等難度議題 ───
  {
    id: 'E',
    name: '性別議題與多元性別',
    description: '面對性傾向探索、性別氣質不符刻板印象與跨性別認同議題，練習性別平等教育。',
    icon: '🅴',
    color: '#a855f7',
    scenarios: ['E-1', 'E-2', 'E-3'],
  },
  {
    id: 'D',
    name: '拒學與適應困難',
    description: '陪伴拒學、情緒行為障礙與長期中輟的學生，練習多元系統合作與個案追蹤。',
    icon: '🅳',
    color: '#0ea5e9',
    scenarios: ['D-1', 'D-2', 'D-3'],
  },
  // ─── 較嚴重議題（需通報判斷）───
  {
    id: 'B',
    name: '霸凌與人際衝突',
    description: '面對校園霸凌、網路霸凌與集體排擠情境，練習受害者支持與系統介入策略。',
    icon: '🅱',
    color: '#f97316',
    scenarios: ['B-1', 'B-2', 'B-3'],
  },
  {
    id: 'C',
    name: '家庭議題',
    description: '處理家庭衝突、疑似兒虐與親職化兒童議題，學習法定通報與家庭系統觀。',
    icon: '🅲',
    color: '#22c55e',
    scenarios: ['C-1', 'C-2', 'C-3'],
  },
  // ─── 高風險危機議題 ───
  {
    id: 'A',
    name: '情緒危機與自我傷害',
    description: '練習面對有自傷行為或情緒困擾的學生，學習建立信任、進行危機評估與通報判斷。',
    icon: '🅰',
    color: '#ef4444',
    scenarios: ['A-1', 'A-2', 'A-3'],
  },
]

export function getModule(id: string) {
  return MODULES.find((m) => m.id === id)
}
