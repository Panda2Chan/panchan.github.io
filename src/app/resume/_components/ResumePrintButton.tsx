'use client'

import { Download, Languages } from 'lucide-react'
import type { ResumeLocale } from '../_data/resumeLocales'
import { useResumePrint } from './ResumePrintProvider'

const localeOptions: { value: ResumeLocale; label: string }[] = [
  { value: 'zh', label: '中文' },
  { value: 'en', label: 'English' },
]

interface ResumePrintButtonProps {
  className?: string
  label: string
}

export default function ResumePrintButton({ className, label }: ResumePrintButtonProps) {
  const { locale, setLocale, exportPdf } = useResumePrint()

  return (
    <div className={`${className ?? ''} print:hidden`} role="group" aria-label={`${label}（选择语言）`}>
      <Languages aria-hidden="true" className="size-4" />
      <span className="inline-flex rounded-md border border-slate-200 bg-slate-50 p-0.5" role="group" aria-label="简历语言">
        {localeOptions.map((option) => (
          <button
            aria-pressed={locale === option.value}
            className={`rounded px-2 py-0.5 text-xs font-medium transition ${
              locale === option.value ? 'bg-slate-950 text-white' : 'text-slate-600 hover:text-slate-950'
            }`}
            key={option.value}
            onClick={() => setLocale(option.value)}
            type="button"
          >
            {option.label}
          </button>
        ))}
      </span>
      <button
        className="inline-flex items-center gap-1.5 rounded-md bg-slate-950 px-2.5 py-1 text-xs font-medium text-white transition hover:bg-slate-800"
        onClick={() => exportPdf()}
        type="button"
      >
        <Download aria-hidden="true" className="size-3.5" />
        <span>{label}</span>
      </button>
    </div>
  )
}
