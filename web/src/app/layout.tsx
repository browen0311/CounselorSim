import type { Metadata } from 'next'
import { Noto_Sans_TC } from 'next/font/google'
import { TooltipProvider } from '@/components/ui/tooltip'
import { Header } from '@/components/layout/header'
import { CONTACT_EMAIL, CONTACT_MAILTO } from '@/lib/site-info'
import './globals.css'

const notoSansTC = Noto_Sans_TC({
  variable: '--font-noto-sans-tc',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
})

export const metadata: Metadata = {
  title: '輔你同行 CounselorSim — AI 輔導晤談演練系統',
  description:
    '專為臺灣國中小輔導教師設計的 AI 晤談模擬演練系統。7 大模組、54 個貼近教育現場的情境、即時回應的虛擬個案、溫暖具體的回饋報告。',
  keywords: ['輔導', '晤談', '演練', 'AI', '教師', '諮商', '模擬', 'CounselorSim'],
  openGraph: {
    title: '輔你同行 CounselorSim',
    description: '專為臺灣國中小輔導教師設計的 AI 晤談模擬演練系統。7 大模組、54 個情境，打開瀏覽器即可開始練習。',
    siteName: '輔你同行 CounselorSim',
    locale: 'zh_TW',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: '輔你同行 CounselorSim — AI 輔導晤談演練系統',
    description: '專為臺灣國中小輔導教師設計的 AI 晤談模擬演練系統。打開瀏覽器即可開始練習。',
  },
  manifest: '/manifest.json',
  other: {
    'apple-mobile-web-app-capable': 'yes',
    'apple-mobile-web-app-status-bar-style': 'default',
    'apple-mobile-web-app-title': '輔你同行',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="zh-TW">
      <head>
        <meta name="theme-color" content="#0d9488" />
        <link rel="apple-touch-icon" href="/apple-icon-180.png" />
      </head>
      <body className={`${notoSansTC.variable} font-sans antialiased bg-slate-50 text-slate-900`}>
        <TooltipProvider>
          <Header />
          <main className="min-h-[calc(100vh-4rem)]">{children}</main>
          <footer className="border-t border-slate-200 bg-white py-6 px-4 text-center text-sm text-slate-500">
            <p>
              ⚠️ 本系統僅供教育訓練用途，不構成專業心理諮商建議。如遇真實危機，請撥打安心專線{' '}
              <strong>1925</strong> 或保護專線 <strong>113</strong>。
            </p>
            <p className="mt-3 text-xs text-slate-400 leading-relaxed max-w-2xl mx-auto">
              本系統引用之法規（含兒少權法、性平法、校園霸凌防制準則等）資訊更新至 2025 年 5 月，
              實際通報程序與時限請依主管機關最新公告為準。本系統不取代正式法規研習訓練。
            </p>
            <p className="mt-2 text-xs text-slate-400">
              輔你同行 CounselorSim v2.0 — 專為臺灣國中小輔導教師設計
            </p>
            <p className="mt-1 text-xs text-slate-500">
              聯絡作者：
              <a href={CONTACT_MAILTO} className="underline underline-offset-2 hover:text-slate-700">
                {CONTACT_EMAIL}
              </a>
            </p>
          </footer>
        </TooltipProvider>
      </body>
    </html>
  )
}
