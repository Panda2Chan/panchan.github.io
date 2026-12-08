'use client'

import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import { flushSync } from 'react-dom'
import type { ResumeLocale } from '../_data/resumeLocales'

interface ResumePrintContextValue {
  /** 当前导出语言 */
  locale: ResumeLocale
  setLocale: (locale: ResumeLocale) => void
  /** 切换到指定语言（默认当前语言）后唤起浏览器打印 / 另存为 PDF */
  exportPdf: (locale?: ResumeLocale) => void
}

const ResumePrintContext = createContext<ResumePrintContextValue | null>(null)

export function useResumePrint() {
  const context = useContext(ResumePrintContext)

  if (!context) {
    throw new Error('useResumePrint 必须在 ResumePrintProvider 内部使用')
  }

  return context
}

export default function ResumePrintProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocale] = useState<ResumeLocale>('zh')

  const exportPdf = useCallback(
    (nextLocale?: ResumeLocale) => {
      // flushSync 保证 window.print() 之前目标语言的打印页已经渲染完成
      flushSync(() => setLocale(nextLocale ?? locale))
      window.print()
    },
    [locale],
  )

  const value = useMemo(() => ({ locale, setLocale, exportPdf }), [locale, exportPdf])

  return <ResumePrintContext.Provider value={value}>{children}</ResumePrintContext.Provider>
}
