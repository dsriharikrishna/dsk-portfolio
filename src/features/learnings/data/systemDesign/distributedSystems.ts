import type { LearningTopic } from '../types';

export const distributedSystemsTopics: LearningTopic[] = [
  {
    id: 'sd-19-cap',
    title: '19. CAP & Network Partitions',
    status: 'Applied',
    updatedAt: 'Dec 2026',
    summary:
      'During a network partition, a distributed system must choose between Consistency (CP: reject/wait) and Availability (AP: may return older data).',
    takeaways: [
      'CP vs AP describes a partition policy per operation, not an entire app.',
      'Use CP for balances and scarce seats; use AP for social feeds and displayed like counts.',
      'Once the partition heals, recovery must reconcile any diverged state.',
    ],
  },
  {
    id: 'sd-20-acid-base',
    title: '20. ACID & BASE',
    status: 'Applied',
    updatedAt: 'Dec 2026',
    summary:
      'ACID guarantees strict transaction invariants (Atomicity, Consistency, Isolation, Durability); BASE favours availability with eventual convergence.',
    takeaways: [
      'ACID consistency = data invariants; CAP consistency = externally observable ordering of distributed operations.',
      'BASE (Basically Available, Soft state, Eventual consistency) still requires a convergence rule so updates are not lost.',
    ],
    examples: [
      {
        title: 'Worked Transfer Invariant',
        detail: 'A = Rs 100, B = Rs 200 (Total = 300). Transfer Rs 50 → A = 50, B = 250 (Total = 300). Atomicity prevents committing only one side.',
      },
    ],
  },
  {
    id: 'sd-21-message-queues',
    title: '21. Message Queues & Asynchronous Work',
    status: 'Applied',
    updatedAt: 'Dec 2026',
    summary:
      'Decouples producers from downstream consumers (RabbitMQ, Amazon SQS, Apache Kafka) so critical responses do not wait on slow tasks.',
    takeaways: [
      'Publish an event only after the business state is safely recorded; consumers must handle retries and duplicate delivery idempotently.',
      'In Kafka, ordering is per partition and consumed records remain until retention/compaction.',
      'Distinguish "Accepted for processing" from "Booking confirmed".',
    ],
  },
  {
    id: 'sd-22-write-policies',
    title: '22. Write-Through & Write-Back',
    status: 'Building',
    updatedAt: 'Dec 2026',
    summary:
      'Write-through updates cache and backing store synchronously; write-back updates cache first and flushes asynchronously.',
    takeaways: [
      'Write-through: caller waits for backing write; less unflushed state.',
      'Write-back: low immediate write latency, but pending changes need durable buffers, dirty-bit tracking, and failure recovery.',
    ],
    examples: [
      {
        title: 'Worked Value Trace (x: 100 → 200)',
        detail: 'Write-through: Cache=200, Backing=200. Write-back before flush: Cache=200, Backing=100; after flush: Cache=200, Backing=200.',
      },
    ],
  },
  {
    id: 'sd-23-rate-limiting',
    title: '23. Rate Limiting',
    status: 'Applied',
    updatedAt: 'Dec 2026',
    summary:
      'Controls how much work a client can submit per period, returning HTTP 429 Too Many Requests when exceeded.',
    takeaways: [
      'Algorithms: Fixed Window Counter, Sliding Window Log, Sliding Window Counter, Token Bucket (bounded bursts), Leaky Bucket (smooth output).',
      'Enforce limits early at CDN/WAF, reverse proxy, or API gateway; choose limiting identity carefully (user, API key, not just shared IP).',
    ],
    examples: [
      {
        title: 'Fixed Window Boundary Spike',
        detail: '10 req/min limit: 10 at 10:00:59 + 10 at 10:01:00 = 20 reqs in 1 second. Sliding window prevents boundary bursts.',
      },
    ],
  },
];
