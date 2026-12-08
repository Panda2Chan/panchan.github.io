import { resumeData } from './resume'
import { resumeDataEn } from './resume.en'
import type { ResumeData } from './types'

/** 简历导出支持的语言 */
export type ResumeLocale = 'zh' | 'en'

export const resumeDataByLocale: Record<ResumeLocale, ResumeData> = {
  zh: resumeData,
  en: resumeDataEn,
}
