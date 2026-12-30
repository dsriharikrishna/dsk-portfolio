import type { LearningSkillGroup } from './types';

export const backendSkillGroups: LearningSkillGroup[] = [
  {
    id: 'backend-engineering',
    skillset: 'Backend Engineering',
    topics: [
      {
        id: 'rbac-auth-boundaries',
        title: 'Multi-Role RBAC & API Auth Boundaries',
        status: 'Applied',
        updatedAt: 'Nov 2026',
        summary:
          'Designing predictable permission checks across UI routes and Node.js / FastAPI endpoints.',
        takeaways: [
          'Enforce permissions at the API/gateway layer first; treat UI hiding as UX, not security.',
          'Model roles as capability sets so new roles compose cleanly.',
        ],
        appliedIn: { name: 'SanathanaVani', href: '/projects' },
      },
      {
        id: 'system-design-resilience',
        title: 'System Design: Rate Limiting, Caching & Retries',
        status: 'Exploring',
        updatedAt: 'Dec 2026',
        summary:
          'Handling transient failures, backpressure, and graceful degradation between frontend clients and backend services.',
        takeaways: [
          'Use exponential backoff with jitter for idempotent GET retries.',
          'Protect downstream services with rate limiting and request deduplication.',
        ],
        appliedIn: { name: 'Engineering Lab', href: '/engineer' },
      },
    ],
  },
  {
    id: 'databases-and-orm',
    skillset: 'Databases & ORM',
    topics: [
      {
        id: 'prisma-postgres-modeling',
        title: 'Relational Schema Design with PostgreSQL & Prisma',
        status: 'Applied',
        updatedAt: 'Oct 2026',
        summary:
          'Designing normalized schemas, indexes, and safe migrations for multi-tenant SaaS workloads.',
        takeaways: [
          'Index foreign keys and frequent filter/sort columns early.',
          'Use transactions for multi-step writes that must succeed or fail together.',
        ],
        appliedIn: { name: 'Stack Map', href: '/engineer' },
      },
    ],
  },
];
