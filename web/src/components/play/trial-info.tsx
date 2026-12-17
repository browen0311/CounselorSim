'use client'

import { useEffect, useState } from 'react'
import { Info } from 'lucide-react'
import { CONTACT_EMAIL, CONTACT_MAILTO, REPO_URL } from '@/lib/site-info'

/** 簡報頁的試用說明；本機使用或自行架設、不限次數時不顯示 */
export function TrialInfo() {
  const [limited, setLimited] = useState(false)

  useEffect(() => {
    let active = true
    fetch('/api/trial')
      .then((response) => (response.ok ? response.json() : null))
      .then((data: { limited: boolean } | null) => {
        if (active && data) setLimited(data.limited)
      })
      .catch(() => {
        // 查不到就不顯示說明，不影響演練
      })
    return () => {
      active = false
    }
  }, [])

  if (!limited) return null

  return (
    <div className="space-y-1 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3">
      <p className="flex items-center gap-2 font-semibold text-slate-800">
        <Info className="h-4 w-4" />
        公開版試用
      </p>
      <p className="text-sm leading-relaxed text-slate-600">
        這個公開版每天可以免費完成 1～2 次演練。想不受限制地使用，可以
        <a
          href={REPO_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="text-teal-700 underline underline-offset-2"
        >
          下載原始碼自行架設
        </a>
        ，或來信{' '}
        <a href={CONTACT_MAILTO} className="break-all text-teal-700 underline underline-offset-2">
          {CONTACT_EMAIL}
        </a>{' '}
        與作者聯繫。
      </p>
    </div>
  )
}
