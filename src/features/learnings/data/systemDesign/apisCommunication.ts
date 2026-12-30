import type { LearningTopic } from '../types';

export const apisCommunicationTopics: LearningTopic[] = [
  {
    id: 'sd-09-rest-gateway',
    title: '9. APIs, REST Operations & API Gateway',
    status: 'Applied',
    updatedAt: 'Dec 2026',
    summary:
      'REST expresses resource operations via HTTP methods (GET, POST, PUT, PATCH, DELETE), while an API Gateway centralizes auth, rate limits, and routing.',
    takeaways: [
      'GET reads, POST creates/submits, PUT replaces, PATCH partially updates, DELETE removes.',
      'API Gateway validates tokens, enforces rate limits, logs requests, and routes to backend services.',
      'Backend services still enforce their own authorization and business rules.',
    ],
  },
  {
    id: 'sd-10-api-styles',
    title: '10. Choosing an API Style (REST, GraphQL, gRPC, WebSocket, Webhook, SOAP)',
    status: 'Applied',
    updatedAt: 'Dec 2026',
    summary:
      'Select the communication protocol based on client needs, service-to-service typing, real-time updates, or external event callbacks.',
    takeaways: [
      'GraphQL lets clients query exact fields (reducing over-fetching); gRPC uses Protocol Buffers + HTTP/2 for typed internal service calls.',
      'WebSockets (HTTP 101 Switching Protocols) keep a persistent bidirectional channel for chat/live scores, avoiding repeated polling.',
      'Webhooks notify a configured callback URL on external events (e.g. PayPal/Nike payment) — always verify signatures and make retries idempotent.',
    ],
  },
  {
    id: 'sd-11-api-vs-sdk',
    title: '11. APIs & Software Development Kits (SDKs)',
    status: 'Applied',
    updatedAt: 'Dec 2026',
    summary:
      'An API defines the interaction contract; an SDK provides reusable libraries, helpers, and tools that wrap the API for faster integration.',
    takeaways: [
      'API = agreed way to order food; SDK = kitchen equipment and tools used to build the service.',
      'SDKs handle repeated setup tasks, but developers still manage permissions, configuration, and error handling.',
    ],
    examples: [
      {
        title: 'App Integration Example',
        detail: 'App code → Identity/Payment/Maps SDK library → Platform API → External Service.',
      },
    ],
  },
];
