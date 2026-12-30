import type { LearningTopic } from '../types';

export const workedDesignsTopics: LearningTopic[] = [
  {
    id: 'sd-29-instagram',
    title: '29. Instagram System Design',
    status: 'Applied',
    updatedAt: 'Dec 2026',
    summary:
      'Separates media delivery (DNS + CDN + Object Storage), API access (WAF + Gateway), and async interactions (Queues + Analytics).',
    takeaways: [
      'Separate services for Identity/Social Graph, Posts/Reels/Feeds, and Interactions/Messages.',
      'Social graph stores who follows whom; metadata stores media ownership; queues drive background fanout and analytics.',
    ],
    appliedIn: { name: 'ORKA.AI', href: '/projects' },
  },
  {
    id: 'sd-30-media-feeds',
    title: '30. Media Processing, Feeds & Recommendations',
    status: 'Applied',
    updatedAt: 'Dec 2026',
    summary:
      'Async reel publishing pipeline (Upload → Safety & Encoding → Object Storage/CDN → Feed Events) and 4-stage feed ranking.',
    takeaways: [
      'Encode renditions (360p, 480p, HD, 4K) asynchronously; creating a post does not wait for every rendition.',
      '4-stage recommendation pipeline: Retrieval → Filtering → Ranking → Reranking (diversity).',
    ],
    examples: [
      {
        title: 'Scale Exercises',
        detail: '300M-follower creator (hybrid/pull fanout), chunked resumable uploads, and batched like counters.',
      },
    ],
  },
  {
    id: 'sd-31-railway-tatkal',
    title: '31. Railway Booking & Tatkal Traffic',
    status: 'Applied',
    updatedAt: 'Dec 2026',
    summary:
      'Handles sudden traffic spikes at the edge while enforcing strict concurrency control on scarce seat inventory.',
    takeaways: [
      'Serve static assets and cached schedules via CDN; pre-scale stateless app instances ahead of Tatkal spikes.',
      'Recheck authoritative inventory on Book; keep DB locks short using timed seat holds (Available → Held → Confirmed/Released).',
      'Never hold a DB transaction open during an external payment call; reconcile late payments and send tickets asynchronously.',
    ],
    examples: [
      {
        title: '10 Seats, 10,000 Contenders',
        detail: 'Authoritative transaction ensures a seat for an overlapping journey is never allocated twice.',
      },
    ],
  },
  {
    id: 'sd-32-upi-payments',
    title: '32. UPI Payment System Design',
    status: 'Applied',
    updatedAt: 'Dec 2026',
    summary:
      'Coordinates Payer App → PSP Bank → NPCI UPI Network → Remitter Bank (PIN + debit) and Beneficiary Bank (credit).',
    takeaways: [
      'App sign-in and UPI PIN transaction authorization are separate checks.',
      'Pending is not the same as successful or failed — a distributed transfer is not a single local DB rollback.',
    ],
    examples: [
      {
        title: 'Worked Rs 1,000 Transfer',
        detail: 'If debit succeeds but credit fails or times out, durable transaction IDs drive reconciliation and reversal.',
      },
    ],
  },
  {
    id: 'sd-33-payment-reliability',
    title: '33. Payment Reliability & Design Revision',
    status: 'Applied',
    updatedAt: 'Dec 2026',
    summary:
      'Correctness under retries, timeouts, and partial failures comes from durable state, idempotency, and recovery rules.',
    takeaways: [
      'Make retries safe with idempotency keys so a network timeout never creates a duplicate payment.',
      'Keep app instances replaceable by storing transaction state in shared durable storage.',
      'Interview checklist: state operations & constraints → draw request path → choose data models → explain bottlenecks & failure recovery.',
    ],
  },
];
