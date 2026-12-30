import type { LearningTopic } from '../types';

export const securityTopics: LearningTopic[] = [
  {
    id: 'sd-26-security-layers',
    title: '26. Security Across the System',
    status: 'Applied',
    updatedAt: 'Dec 2026',
    summary:
      'Defense-in-depth across Authentication, Authorization, API protection, Data security, Infrastructure, and Monitoring.',
    takeaways: [
      'Authentication asks who you are; Authorization asks what you may do (driver vs rider vs admin).',
      'Hash passwords with salted Argon2 (never plaintext or reversible encryption); use TLS in transit and encryption at rest.',
      'Never log passwords or reusable access tokens.',
    ],
  },
  {
    id: 'sd-27-jwt',
    title: '27. JSON Web Tokens (JWT)',
    status: 'Applied',
    updatedAt: 'Dec 2026',
    summary:
      'Compact signed tokens (base64url(header).base64url(payload).signature) carrying verifiable claims.',
    takeaways: [
      'JWTs are encoded, not encrypted — anyone holding one can read the header and payload, so never store secrets in claims.',
      'Always verify signature/MAC, allowed algorithm, exp, iss, and aud before trusting claims.',
      'Deleting a client token on logout does not invalidate a stolen copy — use short lifetimes and revocation/session controls.',
    ],
  },
  {
    id: 'sd-28-sessions-oauth-sso',
    title: '28. Sessions, OAuth 2.0 & Single Sign-On (SSO)',
    status: 'Applied',
    updatedAt: 'Dec 2026',
    summary:
      'Sessions manage server-side state; OAuth 2.0 delegates scoped authorization; OpenID Connect + OAuth 2.0 powers SSO.',
    takeaways: [
      'Multiple servers need a shared session store (e.g. Redis) or sticky routing so any instance recognizes a session ID.',
      'OAuth 2.0 (valet key analogy) grants scoped access without sharing full credentials; OIDC adds identity on top of OAuth 2.0.',
    ],
  },
];
