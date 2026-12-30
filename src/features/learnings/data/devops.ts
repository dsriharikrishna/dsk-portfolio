import type { LearningSkillGroup } from './types';

export const devopsSkillGroups: LearningSkillGroup[] = [
  {
    id: 'devops-and-cloud',
    skillset: 'DevOps & Cloud',
    topics: [
      {
        id: 'docker-cicd-pipelines',
        title: 'Docker Multi-Stage Builds & GitHub Actions CI/CD',
        status: 'Building',
        updatedAt: 'Dec 2026',
        summary:
          'Packaging Next.js and FastAPI/Node services with Docker Compose, Nginx reverse proxies, and automated CI checks.',
        takeaways: [
          'Use multi-stage Docker builds to keep production images minimal.',
          'Run lint, typecheck, and build gates in CI before any deployment.',
          'Store media assets in AWS S3 with scoped IAM policies.',
        ],
        appliedIn: { name: 'Stack Map', href: '/engineer' },
      },
    ],
  },
  {
    id: 'testing-and-quality',
    skillset: 'Testing & Quality',
    topics: [
      {
        id: 'e2e-and-error-states',
        title: 'Playwright E2E Flows & Failure-State Testing',
        status: 'Applied',
        updatedAt: 'Nov 2026',
        summary:
          'Testing critical user journeys end-to-end and verifying loading, empty, and error states.',
        takeaways: [
          'Cover auth, form submission, and core CRUD flows with Playwright.',
          'Treat loading, empty, and error states as first-class UI requirements.',
        ],
        appliedIn: { name: 'Principles', href: '/engineer' },
      },
    ],
  },
  {
    id: 'development-tools',
    skillset: 'Development Tools',
    topics: [
      {
        id: 'git-cli-workflow',
        title: 'Git Workflows, GitHub CLI & AI-Assisted Tooling',
        status: 'Applied',
        updatedAt: 'Dec 2026',
        summary:
          'Streamlining PR reviews, branch hygiene, and local container workflows with GitHub CLI and Docker Desktop.',
        takeaways: [
          'Keep commits atomic and scoped to a single logical change.',
          'Automate formatting and lint checks before pushing.',
        ],
        appliedIn: { name: 'Open Source', href: '/engineer' },
      },
    ],
  },
  {
    id: 'engineering-practices',
    skillset: 'Engineering Practices',
    topics: [
      {
        id: 'feature-based-architecture',
        title: 'Feature-Based & Clean Architecture',
        status: 'Applied',
        updatedAt: 'Dec 2026',
        summary:
          'Organizing large Next.js codebases by domain features (components, data, hooks) for long-term maintainability.',
        takeaways: [
          'Co-locate feature data, hooks, and UI components under src/features/<domain>.',
          'Keep shared primitives strictly domain-agnostic.',
          'Measure performance before optimizing to avoid premature complexity.',
        ],
        appliedIn: { name: 'Portfolio Architecture', href: '/engineer' },
      },
    ],
  },
];
