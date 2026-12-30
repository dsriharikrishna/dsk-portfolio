import type { LearningTopic } from '../types';

export const architectureTopics: LearningTopic[] = [
  {
    id: 'sd-24-microservices-containers',
    title: '24. Microservices & Containers',
    status: 'Applied',
    updatedAt: 'Dec 2026',
    summary:
      'Divides an application into independent services around business responsibilities, packaged in containers and orchestrated with Kubernetes.',
    takeaways: [
      'Use synchronous calls when an immediate result is needed, and async events to decouple downstream work.',
      'Separate databases per service create responsibility for cross-service correctness and schema contracts.',
      'Kubernetes manages deployment, scheduling, replicas, restarts, and resource limits.',
    ],
    examples: [
      {
        title: 'Delivery App Services',
        detail: 'API Gateway → Order Service (Order DB), Payment Service (Payment DB), Delivery Service (Delivery DB).',
      },
    ],
  },
  {
    id: 'sd-25-solid',
    title: '25. SOLID Principles',
    status: 'Applied',
    updatedAt: 'Dec 2026',
    summary:
      'Five object-oriented design guidelines that keep coupling low and cohesion high so changes stay local.',
    takeaways: [
      'S (Single Responsibility): one coherent reason to change; O (Open-Closed): extend via interfaces without editing stable core.',
      'L (Liskov Substitution): subtypes must honour base contracts (a Penguin cannot satisfy a Bird contract that promises flying).',
      'I (Interface Segregation): small focused interfaces; D (Dependency Inversion): depend on abstractions, not concrete provider SDKs.',
    ],
  },
];
