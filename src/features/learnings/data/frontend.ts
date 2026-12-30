import type { LearningSkillGroup } from './types';

export const frontendSkillGroups: LearningSkillGroup[] = [
  {
    id: 'frontend-engineering',
    skillset: 'Frontend Engineering',
    topics: [
      {
        id: 'app-router-boundaries',
        title: 'Next.js App Router & Server/Client Boundaries',
        status: 'Applied',
        updatedAt: 'Dec 2026',
        summary:
          'Separating static shell rendering from interactive client components to keep initial JS bundles lean.',
        takeaways: [
          'Keep metadata, layouts, and static shells in Server Components.',
          'Push "use client" boundaries down to interactive leaves.',
          'Use dynamic imports for heavy below-the-fold sections.',
        ],
        appliedIn: { name: 'ORKA.AI', href: '/projects' },
      },
      {
        id: 'typescript-strict-patterns',
        title: 'TypeScript Strict Mode & Discriminated Unions',
        status: 'Applied',
        updatedAt: 'Nov 2026',
        summary:
          'Modeling UI states and API responses with discriminated unions so impossible states cannot compile.',
        takeaways: [
          'Prefer discriminated unions over boolean flag combinations (isLoading + isError).',
          'Derive component prop types from shared domain interfaces.',
        ],
        appliedIn: { name: 'Orkemy', href: '/projects' },
      },
    ],
  },
  {
    id: 'state-and-data',
    skillset: 'State & Data',
    topics: [
      {
        id: 'server-vs-client-state',
        title: 'Server State (TanStack Query) vs Client State',
        status: 'Applied',
        updatedAt: 'Nov 2026',
        summary:
          'Keeping API cache and synchronization in TanStack Query while reserving Zustand/Redux Toolkit for pure UI and workflow state.',
        takeaways: [
          'Never duplicate server responses into global client stores.',
          'Use optimistic updates with automatic rollback on mutation failure.',
          'Scope query keys cleanly for predictable invalidation.',
        ],
        appliedIn: { name: 'ORKA.AI', href: '/projects' },
      },
      {
        id: 'data-tables-analytics',
        title: 'High-Density Tables & Chart Dashboards',
        status: 'Applied',
        updatedAt: 'Oct 2026',
        summary:
          'Building server-paginated TanStack Table views and responsive Recharts visualizations for enterprise portals.',
        takeaways: [
          'Drive sorting, filtering, and pagination from URL search params.',
          'Memoize column definitions and chart data transforms.',
        ],
        appliedIn: { name: 'SanathanaVani', href: '/projects' },
      },
    ],
  },
  {
    id: 'forms-and-validation',
    skillset: 'Forms & Validation',
    topics: [
      {
        id: 'rhf-zod-schemas',
        title: 'React Hook Form + Zod Schema Architecture',
        status: 'Applied',
        updatedAt: 'Nov 2026',
        summary:
          'Single-source-of-truth validation schemas shared between client forms and API request payloads.',
        takeaways: [
          'Define reusable Zod schemas in src/lib/validations.ts.',
          'Infer TypeScript form types directly with z.infer<typeof schema>.',
          'Surface field-level and server-level errors consistently.',
        ],
        appliedIn: { name: 'Contact & Auth Flows', href: '/contact' },
      },
    ],
  },
  {
    id: 'ui-engineering',
    skillset: 'UI Engineering',
    topics: [
      {
        id: 'design-systems-tokens',
        title: 'Design Systems, Tailwind Tokens & Accessibility',
        status: 'Applied',
        updatedAt: 'Dec 2026',
        summary:
          'Composing accessible Radix/shadcn primitives with semantic CSS variables and 60fps Framer Motion / GSAP transitions.',
        takeaways: [
          'Use semantic HSL tokens (--background, --accent, --border) for consistent theming.',
          'Animate transform and opacity rather than layout-triggering properties.',
          'Ensure keyboard navigation and contrast ratios across all interactive elements.',
        ],
        appliedIn: { name: 'Portfolio UI System', href: '/engineer' },
      },
    ],
  },
];
