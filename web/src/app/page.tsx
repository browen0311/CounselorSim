import Image from 'next/image'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ArrowRight, Brain, MessageCircle, ClipboardCheck, MapPin, Shield, Sparkles } from 'lucide-react'
import { MODULES } from '@/data/modules'

const MODULE_BG_CLASSES: Record<string, string> = {
  A: 'bg-red-500',
  B: 'bg-orange-500',
  C: 'bg-green-500',
  D: 'bg-sky-500',
  E: 'bg-purple-500',
  F: 'bg-pink-500',
}

const MODULE_GRADIENT_CLASSES: Record<string, string> = {
  A: 'from-red-500/80 to-red-700/90',
  B: 'from-orange-500/80 to-orange-700/90',
  C: 'from-green-500/80 to-green-700/90',
  D: 'from-sky-500/80 to-sky-700/90',
  E: 'from-purple-500/80 to-purple-700/90',
  F: 'from-pink-500/80 to-pink-700/90',
}

const MODULE_IMAGE_MAP: Record<string, string> = {
  A: '/images/modules/module-a.jpg',
  B: '/images/modules/module-b.jpg',
  C: '/images/modules/module-c.jpg',
  D: '/images/modules/module-d.jpg',
  E: '/images/modules/module-e.jpg',
  F: '/images/modules/module-f.jpg',
}

const FEATURES = [
  {
    icon: Brain,
    title: '36 個情境，涵蓋你最可能遇到的挑戰',
    description:
      '從自傷危機、校園霸凌到家庭暴力、拒學行為、性別認同——每個情境都取材自臺灣國中小輔導現場。',
  },
  {
    icon: MessageCircle,
    title: '個案會「看你怎麼說」來決定反應',
    description:
      'AI 驅動的隱藏數值系統，讓虛擬個案根據你的晤談品質即時調整態度——說對了，孩子會敞開心房；踩到地雷，他會沉默或想離開。',
  },
  {
    icon: ClipboardCheck,
    title: '教練模式＋回饋報告，陪你覆盤每一步',
    description:
      '開啟教練模式，每回合即時獲得策略提示。練習結束後，收到一份完整的回饋報告——肯定你做得好的，也溫柔地告訴你哪裡可以更好。',
  },
  {
    icon: MapPin,
    title: '為臺灣輔導教師量身打造',
    description:
      '所有法規引用、通報流程、專線號碼、學校組織文化，通通對應臺灣現場。孩子說的是臺灣國中小學生的話，不是翻譯腔。',
  },
]

const STATS = [
  { value: '6', label: '大情境模組' },
  { value: '36', label: '個演練情境' },
  { value: '15', label: '種輔導技術分類' },
  { value: '6', label: '大能力評量維度' },
]

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden px-4 py-16 sm:py-24">
        <Image
          src="/images/ui/hero.jpg"
          alt=""
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-teal-900/70 via-teal-800/60 to-slate-900/80" />
        <div className="relative mx-auto max-w-4xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1.5 text-sm font-medium text-white/90 backdrop-blur-sm">
            <Sparkles className="h-4 w-4" />
            專為臺灣國中小輔導教師設計
          </div>
          <h1 className="mb-4 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            在面對真實孩子之前，
            <br />
            先在這裡安心練習。
          </h1>
          <p className="mx-auto mb-8 max-w-2xl text-lg text-white/85">
            「輔你同行」是 AI 驅動的輔導晤談模擬系統。
            36 個貼近教育現場的情境、即時回應的虛擬個案、溫暖具體的回饋報告——
            讓你在零風險的環境中，反覆磨練輔導專業能力。
          </p>
          <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <Button size="lg" className="bg-white text-teal-700 hover:bg-white/90 shadow-lg font-semibold" asChild>
              <Link href="/scenarios">
                開始我的第一次練習
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="border-white/40 text-white hover:bg-white/10" asChild>
              <Link href="/guide">先看看怎麼使用</Link>
            </Button>
          </div>
          <p className="mt-6 text-sm text-white/60">
            第一次來？從 A-1「手臂上的割痕」開始，3 分鐘就能上手。
          </p>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="border-b border-slate-200 bg-white px-4 py-6">
        <div className="mx-auto grid max-w-4xl grid-cols-2 gap-4 sm:grid-cols-4">
          {STATS.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-2xl font-bold text-teal-600 sm:text-3xl">{stat.value}</p>
              <p className="text-xs text-slate-500 sm:text-sm">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section className="px-4 py-16">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-10 text-center text-2xl font-bold text-slate-900">
            為什麼選擇「輔你同行」？
          </h2>
          <div className="grid gap-6 sm:grid-cols-2">
            {FEATURES.map((feature) => {
              const Icon = feature.icon
              return (
                <Card key={feature.title} className="border-slate-200 shadow-sm transition-shadow hover:shadow-md">
                  <CardContent className="flex gap-4 p-6">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-teal-50 text-teal-600">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="mb-1 font-semibold text-slate-900">{feature.title}</h3>
                      <p className="text-sm leading-relaxed text-slate-600">{feature.description}</p>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="bg-white px-4 py-16">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-10 text-center text-2xl font-bold text-slate-900">
            三步驟，開始你的第一次演練
          </h2>
          <div className="flex flex-col gap-0 sm:flex-row sm:gap-4">
            {[
              { step: '1', label: '選擇情境', desc: '從 36 個校園情境中挑選一個開始' },
              { step: '2', label: '模擬晤談', desc: '與 AI 個案即時對話，練習專業回應' },
              { step: '3', label: '查看回饋', desc: '獲得六大能力分析與改善建議' },
            ].map((item, i) => (
              <div key={item.step} className="flex flex-1 items-center gap-4 sm:flex-col sm:text-center py-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-teal-100 text-xl font-bold text-teal-700">
                  {item.step}
                </div>
                <div>
                  <p className="font-semibold text-slate-900">{item.label}</p>
                  <p className="text-sm text-slate-500">{item.desc}</p>
                </div>
                {i < 2 && (
                  <ArrowRight className="hidden h-5 w-5 shrink-0 text-slate-300 sm:block" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Module Overview Section */}
      <section className="bg-slate-50 px-4 py-16">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-2 text-center text-2xl font-bold text-slate-900">六大情境模組</h2>
          <p className="mb-10 text-center text-slate-600">
            每個模組包含 3 個基礎情境 + 延伸情境，從初階到進階循序漸進
          </p>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {MODULES.map((mod) => (
              <Link key={mod.id} href={`/scenarios?module=${mod.id}`}>
                <Card className="group relative h-full cursor-pointer overflow-hidden border-0 shadow-md transition-all hover:shadow-xl hover:scale-[1.02]">
                  <div className="absolute inset-0">
                    <Image
                      src={MODULE_IMAGE_MAP[mod.id] ?? '/images/modules/module-a.jpg'}
                      alt={mod.name}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className={`absolute inset-0 bg-gradient-to-t ${MODULE_GRADIENT_CLASSES[mod.id] ?? 'from-slate-500/80 to-slate-700/90'}`} />
                  </div>
                  <CardContent className="relative p-5 text-white">
                    <div className="mb-3 flex items-center gap-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/20 text-sm font-bold backdrop-blur-sm">
                        {mod.id}
                      </div>
                      <h3 className="font-semibold drop-shadow-sm">
                        {mod.name}
                      </h3>
                    </div>
                    <p className="mb-3 text-xs leading-relaxed text-white/80 line-clamp-2">
                      {mod.description}
                    </p>
                    <div className="flex items-center justify-between">
                      <Badge className="border-white/30 bg-white/15 text-xs text-white backdrop-blur-sm">
                        {mod.scenarios.length} 個情境
                      </Badge>
                      <ArrowRight className="h-4 w-4 text-white/70 transition-transform group-hover:translate-x-1 group-hover:text-white" />
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Button className="bg-teal-600 hover:bg-teal-700 text-white" size="lg" asChild>
              <Link href="/scenarios">
                查看所有情境
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="bg-white px-4 py-12">
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-3 text-center">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-teal-50">
            <Shield className="h-5 w-5 text-teal-600" />
          </div>
          <h3 className="font-semibold text-slate-900">安全、隱私、零壓力</h3>
          <p className="max-w-xl text-sm leading-relaxed text-slate-500">
            所有對話僅在你的瀏覽器中進行，不儲存個人資料。
            演練過程中犯錯沒關係——這裡是為了讓你安心嘗試而設計的。
          </p>
        </div>
      </section>
    </div>
  )
}
