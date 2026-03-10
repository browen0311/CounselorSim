'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { BookOpen, HelpCircle } from 'lucide-react'
import { cn } from '@/lib/utils'

const NAV_ITEMS = [
  { href: '/scenarios', label: '情境選擇', icon: BookOpen },
  { href: '/guide', label: '快速入門', icon: HelpCircle },
]

export function Header() {
  const pathname = usePathname()

  // Hide header on play page for immersive experience
  const isPlayPage = pathname?.startsWith('/play')

  if (isPlayPage) return null

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2">
          <span className="text-2xl">🫂</span>
          <span className="text-lg font-bold text-teal-700">輔你同行</span>
          <span className="hidden text-sm text-slate-400 sm:inline">CounselorSim</span>
        </Link>

        <nav className="flex items-center gap-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon
            const isActive = pathname?.startsWith(item.href)
            return (
              <Button
                key={item.href}
                variant="ghost"
                size="sm"
                asChild
                className={cn(
                  'text-slate-600 hover:text-teal-700 hover:bg-teal-50',
                  isActive && 'text-teal-700 bg-teal-50'
                )}
              >
                <Link href={item.href}>
                  <Icon className="mr-1.5 h-4 w-4" />
                  <span className="hidden sm:inline">{item.label}</span>
                </Link>
              </Button>
            )
          })}
        </nav>
      </div>
    </header>
  )
}
