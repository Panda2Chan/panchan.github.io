import type { ResumeData } from './types'

export const resumeDataEn: ResumeData = {
  meta: {
    pageTitle: 'Xuanhong Chen - AI-Driven Frontend Engineer',
    description:
      'Online resume of Xuanhong Chen, focused on frontend engineering, AI tool collaboration, spec-driven development and delivery of complex admin systems.',
    keywords: [
      'Frontend Development',
      'React',
      'Vue',
      'Next.js',
      'TypeScript',
      'AI Agent',
      'Claude',
      'Superpowers',
      'Spec Driven Development',
    ],
    canonicalPath: '/resume',
    lastUpdated: '2026-11-26',
  },
  profile: {
    name: 'Xuanhong Chen',
    displayName: 'PanChan - Xuanhong Chen',
    title: 'AI-Driven Frontend / Full-stack Collaboration Engineer',
    location: 'Chengdu, China',
    yearsOfExperience: 6,
    avatarSrc: '/user.png',
    summary:
      '6+ years of experience in Web frontend and admin system development, fluent in Vue, React, Next.js, TypeScript and Node.js. A heavy daily user of Codex, Claude and Cursor, connecting requirement analysis, spec modeling, implementation, refactor verification and release into a reusable engineering workflow.',
    highlights: [
      'Strong at breaking vague business requirements into implementable page structures, data models, acceptance criteria and task lists.',
      'Familiar with spec-driven development and the OpenSpec workflow: settle capability boundaries, field mappings and compatibility strategy before writing code.',
      'Long-term contributor to complex business systems across gaming, payments, memberships, campaigns, data dashboards and SRE platforms.',
      'Able to collaborate with AI Agents on requirement clarification, code location, conflict resolution, compatibility review, page inspection and deployment delivery.',
    ],
    contacts: [
      {
        type: 'phone',
        label: 'Phone',
        value: '+86 13281260713',
        href: 'tel:+8613281260713',
        visible: true,
        webVisible: false,
      },
      {
        type: 'email',
        label: 'Email',
        value: 'a13281260713@gmail.com',
        href: 'mailto:a13281260713@gmail.com',
        visible: true,
      },
      {
        type: 'github',
        label: 'GitHub',
        value: 'Panda2Chan',
        href: 'https://github.com/Panda2Chan',
        visible: true,
      },
      {
        type: 'print',
        label: 'Export PDF',
        value: 'Export PDF',
        visible: true,
      },
    ],
  },
  skillGroups: [
    {
      id: 'frontend',
      title: 'Frontend Frameworks',
      items: ['React', 'Next.js', 'Vue 3', 'React Native'],
      level: 'primary',
    },
    {
      id: 'language-tooling',
      title: 'Languages & Tooling',
      items: [
        'TypeScript',
        'JavaScript',
        'HTML5',
        'CSS3',
        'Git',
        'pnpm',
        'Vite',
        'TurboRepo',
      ],
      level: 'primary',
    },
    {
      id: 'ui-data-viz',
      title: 'UI & Data Visualization',
      items: [
        'Tailwind CSS',
        'shadcn/ui',
        'Ant Design',
        'ECharts',
        'Element UI',
        'Arco Design',
        'VXE-Table',
      ],
      level: 'primary',
    },
    {
      id: 'backend',
      title: 'Backend & Data',
      items: ['Node.js', 'Golang', 'MongoDB', 'MySQL', 'Redis', 'REST API'],
      level: 'secondary',
    },
    {
      id: 'ai-tools',
      title: 'AI Toolchain',
      items: [
        'Codex',
        'Claude',
        'Cursor',
        'OpenSpec',
        'Superpowers',
        'ChatGPT',
        'v0',
        'Grok',
        'AI Agent Collaboration',
      ],
      level: 'primary',
    },
    {
      id: 'legacy',
      title: 'Legacy / Secondary',
      items: ['Vue 2', 'Webpack'],
      level: 'secondary',
    },
  ],
  aiCapabilities: [
    {
      id: 'codex-claude-collab',
      title: 'Codex / Claude Collaborative Development',
      summary:
        'Use Codex and Claude daily for code search, option comparison and repetitive coding, cutting the time spent on manual location, first drafts and regression checks.',
      keywords: [
        'Codex',
        'Claude',
        'Code Search',
        'Option Comparison',
        'Impact Review',
      ],
      evidence: [
        'In cross-module refactors such as the game admin backend, used Codex and Claude to map modules, APIs and field relations, then confirmed business rules and blast radius manually.',
        'For the multi-platform providers, caching, queues, auth and rate limiting chains in KOL Scout, used Codex and Claude to speed up code location and implementation comparison, keeping focus on data source fallback and result quality.',
      ],
    },
    {
      id: 'openspec-driven',
      title: 'OpenSpec Spec-Driven Development',
      summary:
        'Before complex changes, use OpenSpec to pin down scope, data structures, compatibility strategy, edge branches and acceptance conditions, then bring AI into implementation.',
      keywords: [
        'OpenSpec',
        'Data Modeling',
        'Field Mapping',
        'Compatibility Strategy',
        'Edge Branches',
      ],
      evidence: [
        'For configurable templates, conditions, events and event types in the game backend, used OpenSpec to model data and frontend-backend mappings before driving page and API work.',
        'On core MTPay paths such as login, assets, orders and transaction history, used OpenSpec to define component responsibilities and state boundaries so AI edits to forms or modals would not break existing interactions.',
      ],
    },
    {
      id: 'superpowers-workflow',
      title: 'Superpowers Engineering Workflow',
      summary:
        'Use Superpowers to chain task decomposition, test-driven development, systematic debugging, code review and pre-completion verification into a fixed flow, making AI output continuously reviewable.',
      keywords: [
        'Superpowers',
        'TDD',
        'Systematic Debugging',
        'Code Review',
        'Pre-completion Verification',
      ],
      evidence: [
        'When changing KOL Scout data sources, caching and queues, used Superpowers to move through failure checks, implementation, review and regression verification instead of relying on a single generation pass.',
        'When SRE builds or runtime errors appeared, followed the Superpowers systematic debugging steps to read Jenkins, monitoring and log evidence before locating the code defect.',
      ],
    },
    {
      id: 'ai-error-boundary',
      title: 'AI Error Boundary Control',
      summary:
        'Never adopt AI conclusions blindly: rely on source code, APIs and real data flow, and bound the error surface with type checks, automated tests, build results and key page reviews.',
      keywords: [
        'Source Verification',
        'Data Flow Review',
        'Type Checking',
        'Automated Testing',
        'Human Decision',
      ],
      evidence: [
        'For cross-module changes, verified call entry points, field sources and edge branches item by item, keeping human decisions for business trade-offs, compatibility strategy and sensitive operations.',
        'Ran TypeScript checks, automated tests and production builds on AI output, reviewed key pages, and went back to the source to fix any deviation found.',
      ],
    },
  ],
  experiences: [
    {
      id: 'xmj',
      company: 'Chengdu Xingmaiji Technology Co., Ltd.',
      location: 'Chengdu',
      industry: 'Overseas Gaming',
      role: 'Web Developer',
      roleScope: 'Full-stack, frontend-leaning',
      period: '2024 - Present',
      summary:
        'Own the admin backends, landing pages, wallet app and engineering infrastructure for several overseas game projects.',
      achievements: [
        'Built and optimized overseas game admin backends, supporting high-frequency data interaction scenarios.',
        'Led Next.js SSR landing page optimization, improving first-screen load performance and SEO visibility.',
        'Contributed to the pnpm + TurboRepo monorepo design, unifying component library standards and reducing duplicated code.',
        'Built the wallet app with React Native, abstracting reusable form, modal and input components.',
        'Combined AI tools for requirement breakdown, code generation, issue triage and refactor review, improving delivery efficiency.',
      ],
      metrics: [
        {
          label: 'First Screen',
          value: '40%+',
          description: 'Next.js SSR landing page load speed improvement',
        },
        {
          label: 'Reuse',
          value: '30%+',
          description:
            'React Native shared component library boosted development efficiency',
        },
      ],
      technologies: [
        'Next.js',
        'React',
        'React Native',
        'TypeScript',
        'Tailwind CSS',
        'pnpm',
        'TurboRepo',
      ],
    },
    {
      id: 'leishou',
      company: 'Chengdu Leishou Interactive Technology Co., Ltd.',
      location: 'Chengdu',
      industry: 'Domestic Mini Games',
      role: 'Server Developer',
      roleScope: 'Full-stack, frontend-leaning',
      period: '2020 - 2024',
      summary:
        'Led development and maintenance of the game admin backend, data platform, OA system and SDK configuration backend.',
      achievements: [
        'Led development and maintenance of the big data admin backend, OA admin backend and SDK configuration backend.',
        'Integrated advertiser SDKs, covering ad event collection, attribution reporting and data analysis.',
        'Built a data visualization platform on Vue3 + ECharts, supporting funnel, retention and acquisition conversion analysis.',
        'Implemented statistical analysis services in Golang, supporting aggregation and display of million-level user data.',
        'Extracted shared capabilities for permissions, operation logs and configurable queries, improving system maintainability.',
      ],
      metrics: [
        {
          label: 'Ad Data',
          value: '5M+ / day',
          description: 'Ad events and attribution data processed daily',
        },
        {
          label: 'API',
          value: '40%+',
          description: 'Reduction in admin query API response time',
        },
      ],
      technologies: [
        'Vue2',
        'Vue3',
        'Element UI',
        'Arco Design',
        'ECharts',
        'Golang',
        'MySQL',
        'Redis',
      ],
    },
  ],
  projects: [
    {
      id: 'easyadb',
      name: 'EasyADB',
      category: 'Android Device Management Tool',
      role: 'Personal Project / Desktop Developer',
      technologies: ['React', 'C#', 'Swift', 'Go', 'ADB'],
      summary:
        'A graphical ADB tool for Windows and macOS that lets users connect Android phones or TVs, install apps and manage installed software from a desktop.',
      responsibilities: [
        'Wired the React UI into native clients on both platforms, unifying USB device selection, LAN connection and wireless debugging pairing flows.',
        'Parsed APK, APKS and XAPK packages in Go, selected splits per device, and checked Android version and CPU architecture before installation.',
      ],
      achievements: [
        'Re-verified the full package name and app type on the target device before uninstalling, preventing accidental removal of system apps.',
      ],
    },
    {
      id: 'ai-subscription-store',
      name: 'AI Subscription Store',
      category: 'Digital Goods Trading',
      role: 'Personal Project / Full-stack Developer',
      technologies: ['React', 'TypeScript', 'Fastify', 'SQLite'],
      summary:
        'An AI subscription redemption code store supporting plan purchase, order lookup for members and guests, and code claiming after payment settles.',
      responsibilities: [
        'Managed orders and code inventory with SQLite transactions: reserve on order, release on timeout, then assign codes and update the order once payment is confirmed.',
        'Deduplicated by transaction serial number and matched orders by receiving account, amount and payment time, shipping on a unique match and routing ambiguous candidates to manual review.',
      ],
      achievements: [
        'Replayed real settlement records locally to validate on-time payment handling and the reissue flow when billing arrives late.',
      ],
    },
    {
      id: 'kol-scout',
      name: 'KOL Scout',
      category: 'AI KOL Discovery Tool / Chrome Extension',
      role: 'Personal Project / Full-stack Developer',
      technologies: [
        'Chrome Extension MV3',
        'JavaScript',
        'Node.js',
        'Tailwind CSS',
        'OpenAI API',
        'Redis',
      ],
      summary:
        'A KOL discovery and operations Chrome extension for global growth teams, covering creator recall, filtering, saving and export across TikTok, YouTube and X.',
      responsibilities: [
        'Designed the Chrome Side Panel interaction plus the candidate filtering, lead saving and CSV export workflow.',
        'Built multi-platform providers for TikTok, YouTube and X, along with public profile enrichment.',
        'Integrated AI search planning, candidate cleaning, quality filtering, semantic scoring and result reranking.',
      ],
      achievements: [
        'Iterated to v1.3.1, delivering multi-source fallback, caching, queuing, auth and rate limiting.',
        'Established automated testing and extension packaging pipelines covering the core discovery and release paths.',
      ],
    },
    {
      id: 'mtpay-wallet',
      name: 'MTPay Wallet',
      category: 'Mobile Wallet',
      role: 'React Native Frontend Developer',
      technologies: ['React Native', 'TypeScript'],
      summary:
        'A mobile wallet app covering core paths such as login and registration, asset management, order trading and record queries.',
      responsibilities: [
        'Wrapped base and business components including Input, Text, Form, Confirm and Modal.',
        'Improved form state handling, modal interaction and the transaction history page experience.',
        'Contributed to business pages for login and registration, asset management and order trading.',
      ],
      achievements: [
        'Component reuse rate increased by 40%+.',
        'Reduced form and interaction state defects.',
      ],
    },
    {
      id: 'campaign-pages',
      name: 'Game Landing Pages / Campaign Pages',
      category: 'Growth & Acquisition',
      role: 'Next.js Frontend Developer',
      technologies: ['Next.js', 'React', 'Tailwind CSS', 'SEO', 'i18n'],
      summary:
        'Multilingual responsive pages for overseas game acquisition, brand presentation and campaign promotion.',
      responsibilities: [
        'Implemented responsive layouts, i18n, social crawler optimization and SEO configuration.',
        'Handled campaign APIs, caching strategy, event tracking and share flows.',
        'Optimized first-screen performance and the build and release pipeline.',
      ],
      achievements: [
        'Improved page load speed and search / social sharing presentation quality.',
        'Established a reusable landing page implementation pattern.',
      ],
    },
    {
      id: 'game-admin-systems',
      name: 'Game Admin Backend / Data Platform / Support Backend',
      category: 'Complex Admin Systems',
      role: 'Lead Frontend Engineer / Full-stack Collaboration',
      technologies: [
        'Vue2',
        'Vue3',
        'Element UI',
        'Arco Design',
        'VXE-Table',
        'ECharts',
        'Golang',
      ],
      summary:
        'An admin suite covering game parameters, campaign configuration, user data, order transactions, support tickets and data analytics.',
      responsibilities: [
        'Designed permission management, operation logs, configurable queries and data visualization modules.',
        'Abstracted templates, conditions, events and event types into configurable capabilities supporting user-defined queries.',
        'Optimized server query speed and frontend table and chart rendering performance.',
      ],
      achievements: [
        'Frontend development cost reduced by 40%.',
        'Visualization analysis dimensions expanded 3x.',
        'Improved admin system consistency, maintainability and troubleshooting efficiency.',
      ],
    },
    {
      id: 'sre-platform',
      name: 'SRE Operations Platform',
      category: 'Engineering Platform',
      role: 'Frontend Developer',
      technologies: ['Vue3', 'Element Plus', 'Jenkins', 'CI/CD'],
      summary:
        'Provides operations capabilities including project build and deployment, monitoring and alerting, and log analysis.',
      responsibilities: [
        'Integrated the Jenkins CI/CD pipeline.',
        'Improved monitoring, alerting and log analysis pages.',
        'Optimized status presentation and troubleshooting experience during deployment.',
      ],
      achievements: [
        'Deployment efficiency improved by 60%+.',
        'Improved anomaly detection and issue localization efficiency.',
      ],
    },
  ],
  education: {
    school: 'Chengdu Normal University',
    degree: 'Full-time Bachelor',
    major: '',
    period: '2015.09 - 2019.07',
  },
  selfEvaluation: [
    'Focused on engineering efficiency and delivery certainty; I clarify requirements, data structures and acceptance criteria before writing code.',
    'Eager to explore AI tools and Agent collaboration, and able to turn new tools into a stable development workflow.',
    'Fluent in complex admin business domains, able to close the loop on problems across frontend, APIs, data and deployment.',
    'Active V2EX community member; a continuous learner following GitHub, frontend engineering, AI coding tools and productized delivery practices.',
  ],
  print: {
    format: 'A4',
    preferredSections: [
      'profile',
      'skillGroups',
      'aiCapabilities',
      'experiences',
      'projects',
      'selfEvaluation',
      'education',
    ],
    maxPages: 2,
  },
}
