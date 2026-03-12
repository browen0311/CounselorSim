import Link from 'next/link'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  BookOpen,
  PlayCircle,
  MessageSquare,
  BarChart3,
  Lightbulb,
  HelpCircle,
  ArrowRight,
  Target,
  ShieldCheck,
  Zap,
  Info,
  GraduationCap,
  Scale
} from 'lucide-react'

import { MODULES } from '@/data/modules'
import { cn } from '@/lib/utils'

export const metadata = {
  title: '使用指南 | 輔你同行 CounselorSim',
}

export default function GuidePage() {
  const getModuleColorClass = (moduleId: string) => {
    switch (moduleId) {
      case 'A': return 'border-l-red-400'
      case 'B': return 'border-l-orange-400'
      case 'C': return 'border-l-green-400'
      case 'D': return 'border-l-sky-400'
      case 'E': return 'border-l-purple-400'
      case 'F': return 'border-l-pink-400'
      case 'G': return 'border-l-teal-400'
      default: return 'border-l-slate-400'
    }
  }

  return (
    <main className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl font-bold text-slate-900 mb-4">使用指南</h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            歡迎來到「輔你同行」，在這裡你可以安心練習輔導對話，
            在面對真實孩子之前，讓我們先在這裡一起練習、一起成長。
          </p>
        </div>

        {/* Section 1: What is CounselorSim */}
        <section className="mb-12">
          <div className="flex items-center gap-2 mb-6">
            <Info className="w-5 h-5 text-teal-600" />
            <h2 className="text-2xl font-bold text-slate-800">什麼是輔你同行？</h2>
          </div>
          <Card className="border-teal-100 bg-white">
            <CardContent className="p-6">
              <p className="text-slate-700 leading-relaxed mb-4">
                這是一套專為老師設計的 <span className="font-semibold text-teal-700">AI 輔導晤談演練系統</span>。
                我們將真實的校園情境轉化為互動對話，讓你在虛擬環境中練習如何與不同議題的學生溝通。
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                <div className="flex items-start gap-3 p-3 rounded-lg bg-slate-50">
                  <ShieldCheck className="w-5 h-5 text-teal-500 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-slate-800">零風險練習</p>
                    <p className="text-sm text-slate-500">不用擔心說錯話，隨時可以重來。</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3 rounded-lg bg-slate-50">
                  <Target className="w-5 h-5 text-teal-500 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-slate-800">54 個真實情境</p>
                    <p className="text-sm text-slate-500">七大模組涵蓋自傷、霸凌、家庭、拒學、性別、生活適應與人際成長議題。</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Section 2: How to start (Steps) */}
        <section className="mb-12">
          <div className="flex items-center gap-2 mb-6">
            <PlayCircle className="w-5 h-5 text-teal-600" />
            <h2 className="text-2xl font-bold text-slate-800">如何開始？</h2>
          </div>
          <div className="space-y-4">
            {[
              {
                step: 1,
                title: "選擇一個情境",
                description: "從情境選擇頁挑選一個想練習的議題。建議新手從 A-1（初階）開始熟悉操作。",
                icon: BookOpen
              },
              {
                step: 2,
                title: "閱讀情境簡報",
                description: "在開始前，先了解個案的背景資料、轉介來源以及目前的狀況，這有助於你進入角色。",
                icon: Info
              },
              {
                step: 3,
                title: "開始與個案對話",
                description: "像真正的晤談一樣，用自然的方式跟個案說話。系統會即時評估你的回應並給予回饋。",
                icon: MessageSquare
              },
              {
                step: 4,
                title: "查看回饋報告",
                description: "對話結束後，系統會生成詳細的報告，包含表現分析與具體的改善建議。",
                icon: BarChart3
              }
            ].map((s) => (
              <div key={s.step} className="flex gap-4 p-4 rounded-xl border border-slate-200 bg-white hover:border-teal-200 transition-colors">
                <div className="w-10 h-10 rounded-full bg-teal-50 flex items-center justify-center text-teal-600 font-bold shrink-0">
                  {s.step}
                </div>
                <div>
                  <h3 className="font-bold text-slate-800 mb-1 flex items-center gap-2">
                    <s.icon className="w-4 h-4 text-teal-500" />
                    {s.title}
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {s.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Section 2.5: Modules Brief */}
        <section className="mb-12">
          <div className="flex items-center gap-2 mb-6">
            <Target className="w-5 h-5 text-teal-600" />
            <h2 className="text-2xl font-bold text-slate-800">七大練習模組</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {MODULES.map((module) => (
              <Card key={module.id} className={cn("border-l-4 h-full", getModuleColorClass(module.id))}>
                <CardHeader className="p-4 pb-0">
                  <div className="flex justify-between items-start mb-2">
                    <CardTitle className="text-lg font-bold text-slate-800">
                      {module.id} {module.name}
                    </CardTitle>
                    <Badge variant="secondary" className="bg-slate-100 text-slate-500 text-[10px]">
                      {module.scenarios.length} 個情境
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="p-4 pt-2">
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {module.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Section 3: Coach Mode & Hidden Values */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <section>
            <div className="flex items-center gap-2 mb-6">
              <Lightbulb className="w-5 h-5 text-teal-600" />
              <h2 className="text-xl font-bold text-slate-800">教練模式是什麼？</h2>
            </div>
            <Card className="border-amber-100 bg-amber-50/30 h-full">
              <CardContent className="p-6">
                <p className="text-slate-700 text-sm leading-relaxed mb-4">
                  教練模式像是一位資深導師在旁邊輕聲指導。當你開啟此模式時：
                </p>
                <ul className="space-y-2 text-sm text-slate-600">
                  <li className="flex gap-2">
                    <span className="text-amber-500">•</span>
                    <span>系統會在你回應前提供「同理反映」或「具體建議」。</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-amber-500">•</span>
                    <span>幫助你練習專業的輔導技巧，減少面對冷場的焦慮。</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-amber-500">•</span>
                    <span>適合剛接觸系統或想精進特定技巧的老師。</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </section>

          <section>
            <div className="flex items-center gap-2 mb-6">
              <Zap className="w-5 h-5 text-teal-600" />
              <h2 className="text-xl font-bold text-slate-800">隱藏數值怎麼運作？</h2>
            </div>
            <Card className="border-sky-100 bg-sky-50/30 h-full">
              <CardContent className="p-6">
                <p className="text-slate-700 text-sm leading-relaxed mb-4">
                  每個個案背後都有四個即時變動的核心數值：
                </p>
                <div className="grid grid-cols-2 gap-3 text-[12px]">
                  <div className="p-2 bg-white rounded border border-sky-100">
                    <span className="font-bold text-sky-700">信任度</span>：影響 disclosure 程度
                  </div>
                  <div className="p-2 bg-white rounded border border-sky-100">
                    <span className="font-bold text-sky-700">開放性</span>：影響話語的多寡
                  </div>
                  <div className="p-2 bg-white rounded border border-sky-100">
                    <span className="font-bold text-sky-700">情緒值</span>：影響反應的強度
                  </div>
                  <div className="p-2 bg-white rounded border border-sky-100">
                    <span className="font-bold text-sky-700">危機感</span>：涉及安全的警示
                  </div>
                </div>
                <p className="mt-4 text-xs text-slate-500 italic">
                  * 你的每一句話都會讓數值上下波動，進而改變個案的反應。
                </p>
              </CardContent>
            </Card>
          </section>
        </div>

        {/* Section 4: Theoretical Foundation */}
        <section className="mb-12">
          <div className="flex items-center gap-2 mb-6">
            <GraduationCap className="w-5 h-5 text-teal-600" />
            <h2 className="text-2xl font-bold text-slate-800">理論基礎</h2>
          </div>
          <Card className="border-teal-100 bg-white">
            <CardContent className="p-6">
              <p className="text-slate-700 leading-relaxed mb-5">
                本系統的評估與回饋機制整合了多種經過實證支持的輔導理論與助人模式，
                以貼近臺灣學校輔導現場的實務需求：
              </p>
              <div className="space-y-4">
                <div className="p-4 rounded-lg bg-slate-50 border border-slate-100">
                  <h3 className="font-bold text-slate-800 mb-1">個人中心取向（Carl Rogers）</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    系統的核心評估維度以同理心、無條件正向關懷與真誠一致為基礎，
                    強調建立信任關係是有效輔導的前提。
                  </p>
                </div>
                <div className="p-4 rounded-lg bg-slate-50 border border-slate-100">
                  <h3 className="font-bold text-slate-800 mb-1">Carkhuff 同理回應層次量表</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    系統依據 Carkhuff（1969）的五層次模型評估同理反映的品質，
                    從最基本的「忽略情緒」到最高層次的「引導覺察深層模式」。
                  </p>
                </div>
                <div className="p-4 rounded-lg bg-slate-50 border border-slate-100">
                  <h3 className="font-bold text-slate-800 mb-1">Hill 三階段助人模式</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    情境難度對應 Clara Hill 的三階段架構——初階情境聚焦「探索」（建立關係、同理），
                    中階聚焦「洞察」（重新框架、面質），進階聚焦「行動」（目標設定、資源連結）。
                  </p>
                </div>
                <div className="p-4 rounded-lg bg-slate-50 border border-slate-100">
                  <h3 className="font-bold text-slate-800 mb-1">其他參考理論</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    部分情境融入焦點解決短期治療（SFBT）的例外問句與量尺技術、
                    認知行為治療（CBT）的認知重構概念，以及修復式正義與家庭系統觀點。
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Section 4.5: Legal Disclaimer */}
        <section className="mb-12">
          <div className="flex items-center gap-2 mb-6">
            <Scale className="w-5 h-5 text-teal-600" />
            <h2 className="text-2xl font-bold text-slate-800">法規資訊與聲明</h2>
          </div>
          <Card className="border-amber-200 bg-amber-50/40">
            <CardContent className="p-6">
              <div className="space-y-4 text-sm text-slate-700 leading-relaxed">
                <p>
                  本系統涉及之法規內容（包含兒童及少年福利與權益保障法、性別平等教育法、
                  校園霸凌防制準則、學生輔導法、自殺防治法等）<strong className="text-amber-800">資訊更新至 2025 年 5 月</strong>。
                </p>
                <p>
                  上述法規持續修訂中，尤其通報時限、通報對象與處理流程可能因修法而變動。
                  使用者在實際工作中，請務必依據<strong className="text-amber-800">主管機關最新公告之法令規定</strong>辦理。
                </p>
                <p>
                  本系統為<strong>教育訓練用途之模擬演練工具</strong>，不取代學校或主管機關辦理之
                  責任通報研習、性別平等教育研習或其他法定訓練。
                  如有法規適用疑義，請洽詢學校法規承辦人或主管教育行政機關。
                </p>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Section 5: FAQ */}
        <section className="mb-12">
          <div className="flex items-center gap-2 mb-6">
            <HelpCircle className="w-5 h-5 text-teal-600" />
            <h2 className="text-2xl font-bold text-slate-800">常見問題 FAQ</h2>
          </div>
          <div className="space-y-4">
            {[
              {
                q: "個案一直沉默或回答得很簡短怎麼辦？",
                a: "這代表個案目前的「信任度」或「開放性」較低。試著使用同理心、不評價的回應來建立關係，或是給予個案更多的等待空間。"
              },
              {
                q: "可以重新練習同一個情境嗎？",
                a: "當然可以！建議你在查看完回饋報告後，帶著新的體悟重新挑戰。即使是同一個情境，個案也會根據你的回應給出不同的反應。"
              },
              {
                q: "回饋報告的分數代表什麼？",
                a: "分數是根據你的同理心、專業度、應對策略等維度綜合計算而來。它是一個參考指標，幫助你觀察自己的成長，而非絕對的評斷。"
              },
              {
                q: "延伸情境怎麼解鎖？",
                a: "當你在基礎情境的回饋報告中獲得 70 分以上（評級為「良好」以上），對應的延伸情境就會自動解鎖。延伸情境會接續同一個個案的故事，提供更深入的練習。"
              },
              {
                q: "教練模式會影響分數嗎？",
                a: "不會影響。教練模式只是提供額外的提示參考，幫助你掌握技巧，最終的分數完全取決於你在對話中的實際表現。"
              },
              {
                q: "系統會記住我的練習紀錄嗎？",
                a: "會的。你的練習進度和最佳分數會儲存在瀏覽器中。但請注意，如果清除瀏覽器快取或資料，紀錄會被移除。建議在同一台裝置上進行練習。"
              }
            ].map((faq, i) => (
              <div key={i} className="bg-white p-6 rounded-xl border border-slate-200">
                <h3 className="font-bold text-slate-800 mb-2 flex gap-2">
                  <span className="text-teal-600">Q:</span>
                  {faq.q}
                </h3>
                <p className="text-slate-600 text-sm pl-6 leading-relaxed">
                  <span className="font-semibold text-slate-400 -ml-6 mr-3">A:</span>
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <div className="text-center mt-16 p-8 rounded-3xl bg-teal-600 text-white">
          <h2 className="text-2xl font-bold mb-4">準備好了嗎？</h2>
          <p className="mb-8 opacity-90">讓我們開始第一次的練習，陪伴孩子走過這段路。</p>
          <Button asChild size="lg" className="bg-white text-teal-700 hover:bg-slate-100 border-none px-8 h-12 text-lg font-bold rounded-full">
            <Link href="/scenarios">
              開始選擇情境 <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </Button>
        </div>
      </div>
    </main>
  )
}
