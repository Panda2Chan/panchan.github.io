import type { ResumeLocale } from '../_data/resumeLocales'
import type { ResumeData, ResumeLink } from '../_data/types'

interface ResumeMarkdownCopy {
  labels: {
    location: string
    experience: string
    currentCompany: string
    phone: string
    email: string
    github: string
    links: string
    profile: string
    skills: string
    aiCapabilities: string
    keywords: string
    evidence: string
    experiences: string
    techStack: string
    projects: string
    projectType: string
    projectRole: string
    projectSummary: string
    contributions: string
    projectHighlight: string
    education: string
    selfEvaluation: string
  }
  /** 工作年限后缀，例如「6年」/「6 years」 */
  yearsSuffix: string
  /** PDF 中需要加粗的关键词，必须逐字出现在对应语言的数据文案里 */
  emphasisTerms: readonly string[]
}

const markdownCopy: Record<ResumeLocale, ResumeMarkdownCopy> = {
  zh: {
    labels: {
      location: '所在地',
      experience: '工作经验',
      currentCompany: '当前公司',
      phone: '电话',
      email: '邮箱',
      github: 'GitHub',
      links: '链接',
      profile: '个人简介',
      skills: '技能栈',
      aiCapabilities: 'AI / Spec 工程能力',
      keywords: '关键词',
      evidence: '实践',
      experiences: '工作经历',
      techStack: '技术栈',
      projects: '项目经验',
      projectType: '类型',
      projectRole: '角色',
      projectSummary: '功能',
      contributions: '贡献',
      projectHighlight: '项目亮点',
      education: '教育经历',
      selfEvaluation: '自我评价',
    },
    yearsSuffix: '年',
    emphasisTerms: [
      'AI Agent',
      'AI 工具',
      'Codex',
      'Claude',
      'Cursor',
      'Golang',
      'Jenkins CI/CD',
      'Next.js',
      'Node.js',
      'OpenSpec',
      'Superpowers',
      'React Native',
      'React',
      'Spec 驱动开发',
      'TypeScript',
      'Vue3 + ECharts',
      'Vue',
      'pnpm + TurboRepo',
      '6 年',
      '40%+',
      '30%+',
      '500w+ / day',
      '百万级用户',
      '前端开发成本降低 40%',
      '可视化分析维度扩展 3 倍',
      '部署效率提升 60%+',
      '需求分析',
      '规格建模',
      '代码实现',
      '重构验证',
      '交付发布',
      '工程效率',
      '交付确定性',
      '数据结构',
      '验收标准',
      '稳定的开发流程',
      '复杂后台业务',
      '问题闭环',
      '前端工程化',
      '产品化交付',
    ],
  },
  en: {
    labels: {
      location: 'Location',
      experience: 'Experience',
      currentCompany: 'Current Company',
      phone: 'Phone',
      email: 'Email',
      github: 'GitHub',
      links: 'Links',
      profile: 'Profile',
      skills: 'Skills',
      aiCapabilities: 'AI / Spec Engineering',
      keywords: 'Keywords',
      evidence: 'Evidence',
      experiences: 'Work Experience',
      techStack: 'Tech Stack',
      projects: 'Projects',
      projectType: 'Type',
      projectRole: 'Role',
      projectSummary: 'Overview',
      contributions: 'Contributions',
      projectHighlight: 'Highlight',
      education: 'Education',
      selfEvaluation: 'Self Assessment',
    },
    yearsSuffix: ' years',
    emphasisTerms: [
      'Frontend development cost reduced by 40%',
      'Deployment efficiency improved by 60%+',
      'Component reuse rate increased by 40%+',
      'Visualization analysis dimensions expanded 3x',
      'Next.js SSR landing page load speed improvement',
      'pnpm + TurboRepo monorepo design',
      'data visualization platform on Vue3 + ECharts',
      'million-level user data',
      '6+ years of experience',
      'stable development workflow',
      'spec-driven development',
      'systematic debugging',
      'TypeScript checks',
      'AI coding tools',
      'automated tests',
      'Jenkins CI/CD',
      'React Native',
      'Superpowers',
      'TypeScript',
      'AI Agents',
      'OpenSpec',
      'AI tools',
      'Next.js',
      'Claude',
      'Golang',
      'Codex',
    ],
  },
}

interface MarkdownEmphasis {
  terms: Set<string>
  pattern: RegExp | null
}

const emphasisByLocale = new Map<ResumeLocale, MarkdownEmphasis>()

const getEmphasis = (locale: ResumeLocale): MarkdownEmphasis => {
  const cached = emphasisByLocale.get(locale)

  if (cached) {
    return cached
  }

  const sortedTerms = [...markdownCopy[locale].emphasisTerms].sort(
    (first, second) => second.length - first.length,
  )
  const emphasis: MarkdownEmphasis = {
    terms: new Set<string>(sortedTerms),
    pattern: sortedTerms.length
      ? new RegExp(
          `(${sortedTerms.map((term) => term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`,
          'g',
        )
      : null,
  }

  emphasisByLocale.set(locale, emphasis)

  return emphasis
}

const normalizeInlineText = (value: string) => value.replace(/\s+/g, ' ').trim()

const escapeMarkdownFragment = (value: string) =>
  value.replace(/([\\`*_[\]{}()#+.!|<>~>-])/g, '\\$1')

const escapeMarkdownInline = (value: string) =>
  escapeMarkdownFragment(normalizeInlineText(value))

const emphasizeMarkdown = (value: string, emphasis: MarkdownEmphasis) => {
  const normalized = normalizeInlineText(value)

  if (!emphasis.pattern) {
    return escapeMarkdownFragment(normalized)
  }

  return normalized
    .split(emphasis.pattern)
    .map((part) => {
      const escapedPart = escapeMarkdownFragment(part)

      return emphasis.terms.has(part) ? `**${escapedPart}**` : escapedPart
    })
    .join('')
}

const safeContactHref = (href?: string) => {
  if (!href || !/^(?:https?:|mailto:|tel:)/i.test(href)) {
    return null
  }

  return encodeURI(href).replace(/[<>]/g, (character) =>
    character === '<' ? '%3C' : '%3E',
  )
}

const buildContactLink = (contact: ResumeLink, text = contact.value) => {
  const href = safeContactHref(contact.href)
  const escapedText = escapeMarkdownInline(text)

  return href ? `[${escapedText}](<${href}>)` : escapedText
}

const joinDetails = (
  items: Array<string | undefined>,
  separator = ' | ',
) =>
  items
    .map((item) => item?.trim())
    .filter((item): item is string => Boolean(item))
    .map(escapeMarkdownInline)
    .join(separator)

const pushSection = (lines: string[], title: string) => {
  lines.push('---', '', `## ${title}`, '')
}

const pushList = (
  lines: string[],
  items: string[],
  emphasis: MarkdownEmphasis,
  indent = '',
) => {
  items.forEach((item) =>
    lines.push(`${indent}- ${emphasizeMarkdown(item, emphasis)}`),
  )
  lines.push('')
}

export function buildResumeMarkdown(
  data: ResumeData,
  locale: ResumeLocale = 'zh',
): string {
  const { labels, yearsSuffix } = markdownCopy[locale]
  const emphasis = getEmphasis(locale)
  const { profile } = data
  const contacts = profile.contacts.filter(
    (contact) => contact.visible && contact.type !== 'print',
  )
  const phones = contacts.filter((contact) => contact.type === 'phone')
  const emails = contacts.filter((contact) => contact.type === 'email')
  const githubLinks = contacts.filter((contact) => contact.type === 'github')
  const otherLinks = contacts.filter(
    (contact) => !['phone', 'email', 'github', 'location'].includes(contact.type),
  )
  const currentCompany = data.experiences[0]?.company
  const lines: string[] = ['---', '']

  lines.push(
    `- **${labels.location}**: ${escapeMarkdownInline(profile.location)}`,
    `- **${labels.experience}**: ${profile.yearsOfExperience}${yearsSuffix}`,
  )

  if (currentCompany) {
    lines.push(
      `- **${labels.currentCompany}**: ${escapeMarkdownInline(currentCompany)}`,
    )
  }

  phones.forEach((contact) => {
    lines.push(`- **${labels.phone}**: ${buildContactLink(contact)}`)
  })

  if (emails.length > 0) {
    lines.push(
      `- **${labels.email}**: ${emails.map((contact) => buildContactLink(contact)).join(' | ')}`,
    )
  }

  githubLinks.forEach((contact) => {
    lines.push(
      `- **${labels.github}**: ${buildContactLink(contact, contact.href ?? contact.value)}`,
    )
  })

  otherLinks.forEach((contact) => {
    lines.push(`- **${labels.links}**: ${buildContactLink(contact)}`)
  })
  lines.push('')

  pushSection(lines, labels.profile)
  pushList(lines, [profile.summary, ...profile.highlights], emphasis)

  pushSection(lines, labels.skills)
  data.skillGroups.forEach((group) => {
    lines.push(
      `- **${escapeMarkdownInline(group.title)}**: ${escapeMarkdownInline(group.items.join(', '))}`,
    )
  })
  lines.push('')

  pushSection(lines, labels.aiCapabilities)
  data.aiCapabilities.forEach((capability) => {
    lines.push(
      `### ${escapeMarkdownInline(capability.title)}`,
      '',
      `- ${emphasizeMarkdown(capability.summary, emphasis)}`,
      `- **${labels.keywords}**: ${escapeMarkdownInline(capability.keywords.join(', '))}`,
      `- **${labels.evidence}**:`,
    )
    pushList(lines, capability.evidence, emphasis, '  ')
  })

  pushSection(lines, labels.experiences)
  data.experiences.forEach((experience) => {
    lines.push(
      `### ${joinDetails([experience.company, experience.location, experience.industry])}`,
      '',
      `**${joinDetails([
        experience.role,
        experience.roleScope,
        experience.period,
      ])}**`,
      '',
      `- ${emphasizeMarkdown(experience.summary, emphasis)}`,
    )

    experience.metrics?.forEach((metric) => {
      const description = metric.description
        ? `: ${emphasizeMarkdown(metric.description, emphasis)}`
        : ''
      lines.push(
        `- **${escapeMarkdownInline(`${metric.label} ${metric.value}`)}**${description}`,
      )
    })
    experience.achievements.forEach((achievement) => {
      lines.push(`- ${emphasizeMarkdown(achievement, emphasis)}`)
    })
    lines.push(
      `- **${labels.techStack}**: ${escapeMarkdownInline(experience.technologies.join(', '))}`,
      '',
    )
  })

  pushSection(lines, labels.projects)
  data.projects.forEach((project) => {
    lines.push(
      `### ${escapeMarkdownInline(project.name)}`,
      '',
      `- **${labels.projectType}**: ${escapeMarkdownInline(project.category)}`,
      `- **${labels.projectRole}**: ${escapeMarkdownInline(project.role)}`,
      `- **${labels.techStack}**: ${escapeMarkdownInline(project.technologies.join(', '))}`,
      `- **${labels.projectSummary}**: ${emphasizeMarkdown(project.summary, emphasis)}`,
      `- **${labels.contributions}**:`,
    )
    pushList(
      lines,
      [...project.responsibilities, ...project.achievements],
      emphasis,
      '  ',
    )

    if (project.projectHighlight) {
      lines.push(
        `- **${labels.projectHighlight}**: ${escapeMarkdownInline(project.projectHighlight)}`,
      )
    }

    const visibleProjectLinks = project.links?.filter((link) => link.visible) ?? []

    if (visibleProjectLinks.length > 0) {
      lines.push(
        `- **${labels.links}**: ${visibleProjectLinks.map((link) => buildContactLink(link)).join(' | ')}`,
        '',
      )
    }
  })

  pushSection(lines, labels.education)
  lines.push(
    `- ${joinDetails([
      data.education.degree,
      data.education.school,
      data.education.major,
      data.education.period,
    ])}`,
    '',
  )

  pushSection(lines, labels.selfEvaluation)
  pushList(lines, data.selfEvaluation, emphasis)

  return `${lines.join('\n').trim()}\n`
}
