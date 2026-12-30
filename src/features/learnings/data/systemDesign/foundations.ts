import type { LearningTopic } from '../types';

export const foundationsTopics: LearningTopic[] = [
  {
    id: 'sd-01-dns-app-start',
    title: '1. Opening an App & Resolving Its Address (DNS)',
    status: 'Applied',
    updatedAt: 'Dec 2026',
    summary:
      'DNS resolves a human-friendly hostname to an IPv4 (32-bit) or IPv6 (128-bit) address before any HTTP/TLS request can be delivered.',
    takeaways: [
      'Check local and recursive resolver caches first to avoid repeating the full lookup.',
      'If uncached, the recursive resolver follows referrals: Root (13 named authorities worldwide) → TLD (.com) → Authoritative name server.',
      'The authoritative server returns the DNS record with a TTL; the client then opens a connection with TLS for HTTPS.',
    ],
    examples: [
      {
        title: 'Jio Hotstar App Launch',
        detail: 'App starts → checks connectivity / shows cached content → DNS resolves service hostname → TLS handshake → API feed request.',
      },
    ],
  },
  {
    id: 'sd-02-hld-lld',
    title: '2. High Level Design (HLD) & Low Level Design (LLD)',
    status: 'Applied',
    updatedAt: 'Dec 2026',
    summary:
      'HLD describes the overall architecture (services, storage, communication, request paths); LLD describes internal component details (classes, interfaces, data models, rules).',
    takeaways: [
      'Start with the overall request path, then pick one component and specify its state, operations, rules, and failure behaviour.',
      'Use interfaces + factories to swap implementations (e.g. UPI vs Card behind a Payment interface).',
      'A Singleton controls shared instance creation where appropriate — it does not mean only one user or connection can exist.',
    ],
    examples: [
      {
        title: 'Railway Booking HLD vs LLD',
        detail: 'HLD: Auth, Search, Inventory, Booking, Payment, Notification + Cache/DB/Queues. LLD: User, Train, Coach, Seat, Booking, PNR models + reserve()/cancel().',
      },
    ],
  },
  {
    id: 'sd-03-scaling',
    title: '3. Horizontal & Vertical Scaling',
    status: 'Applied',
    updatedAt: 'Dec 2026',
    summary:
      'Vertical scaling (scale up) upgrades CPU/RAM/storage on one machine; horizontal scaling (scale out) adds more instances behind a load balancer.',
    takeaways: [
      'Vertical scaling is simpler to coordinate but hits hardware limits and leaves a single point of failure.',
      'Horizontal scaling grows capacity further and improves resilience, but adds coordination and state-consistency costs.',
      'Adding more application servers does not automatically remove a bottleneck in a shared database.',
    ],
    examples: [
      {
        title: 'Restaurant Waiter Analogy',
        detail: '1 super-fast waiter = Vertical (4→32 cores, 8→128 GB RAM). Multiple waiters sharing tables = Horizontal (Load Balancer → Server A, Server B).',
      },
    ],
  },
];
