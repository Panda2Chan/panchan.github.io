'use client'

import type { ReactNode } from 'react'
import { useResumePrint } from './ResumePrintProvider'

interface ResumePrintArticlesProps {
  zh: ReactNode
  en: ReactNode
}

/**
 * 同时渲染中英文两份打印页，由 data-print-lang 决定打印哪一份。
 * 两份 DOM 常驻，避免切换语言后打印到未渲染完成的内容。
 */
export default function ResumePrintArticles({ zh, en }: ResumePrintArticlesProps) {
  const { locale } = useResumePrint()

  return (
    <div className="resume-print-root" data-print-lang={locale}>
      {zh}
      {en}
    </div>
  )
}
