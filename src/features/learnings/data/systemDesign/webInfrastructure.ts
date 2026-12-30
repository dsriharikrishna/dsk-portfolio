import type { LearningTopic } from '../types';

export const webInfrastructureTopics: LearningTopic[] = [
  {
    id: 'sd-04-load-balancing',
    title: '4. Load Balancing (L4 / L7 & Anycast)',
    status: 'Applied',
    updatedAt: 'Dec 2026',
    summary:
      'Distributes incoming traffic across healthy backend instances so no single server is overloaded while others sit idle.',
    takeaways: [
      'Layer 4 routes on IP, port, and TCP/UDP flows; Layer 7 routes on HTTP host, path, and headers.',
      'Deployments include Hardware (F5 BIG-IP), Software (NGINX, HAProxy, Envoy), or Cloud-managed load balancers.',
      'With Anycast, multiple sites advertise the same IP and network routing picks a reachable path — not guaranteed to be the least busy server.',
    ],
    examples: [
      {
        title: 'Hotstar Match Traffic Police',
        detail: 'Health checks stop routing to failed instances; check availability of the load balancer and DB too so they do not become SPOFs.',
      },
    ],
  },
  {
    id: 'sd-05-cdn',
    title: '5. Content Delivery Networks (CDN)',
    status: 'Applied',
    updatedAt: 'Dec 2026',
    summary:
      'Serves cacheable assets (images, video segments, scripts) from edge locations close to users, falling back to the origin only on a miss.',
    takeaways: [
      'Edge hits avoid long-distance round trips to the authoritative origin server.',
      'On a cache miss, the edge fetches from origin and stores a copy according to caching headers.',
    ],
    examples: [
      {
        title: 'Worked Latency (80% Hit Rate)',
        detail: 'Origin = 2,500 ms, Edge hit = 20 ms. Mean = 0.80 × 20 + 0.20 × 2,500 = 516 ms (51,600 ms for 100 requests vs 250,000 ms all-origin).',
      },
    ],
  },
  {
    id: 'sd-06-proxies',
    title: '6. Forward & Reverse Proxies',
    status: 'Applied',
    updatedAt: 'Dec 2026',
    summary:
      'A forward proxy represents the client side for outbound policies; a reverse proxy sits in front of backends for TLS termination, routing, and WAF.',
    takeaways: [
      'Forward proxy (e.g. Squid): sits between clients and the internet; destination sees the proxy.',
      'Reverse proxy (e.g. NGINX, HAProxy, Apache): sits in front of backends; client sees the proxy as the service endpoint.',
      'TLS termination at the proxy ends the client TLS session there; proxy-to-backend can also use TLS.',
    ],
    examples: [
      {
        title: 'Controlled Entry Point',
        detail: 'A reverse proxy can compress responses, enforce rate limits, apply WAF rules, and route to backend pools.',
      },
    ],
  },
  {
    id: 'sd-07-tls',
    title: '7. TLS Certificates & Trusted Identity',
    status: 'Applied',
    updatedAt: 'Dec 2026',
    summary:
      'HTTPS uses TLS and CA-signed certificates to bind a domain name to a public key and establish encrypted, authenticated traffic.',
    takeaways: [
      'Symmetric encryption encrypts bulk data with shared session keys; public-key crypto & digital signatures verify identity.',
      'A Certificate Authority (CA) verifies domain control and signs the certificate; clients validate trust chain, signature, hostname, and expiry.',
      'A bare hash only detects changes — authenticity requires verifying the digital signature and trusted CA chain.',
    ],
  },
  {
    id: 'sd-08-caching',
    title: '8. Caching & Complete Request Flow',
    status: 'Applied',
    updatedAt: 'Dec 2026',
    summary:
      'Keeps reusable copies of data at browser, DNS, proxy, CDN, Redis/Memcached, or DB layers to cut latency and database load.',
    takeaways: [
      'On a hit, serve the valid cached value; on a miss, query the source, return it, and store a copy.',
      'Define explicit expiry (TTL) or invalidation when underlying data changes; memory costs money and stale data can mislead.',
      'Redis supports multiple data structures and optional persistence (snapshots / AOF).',
    ],
    examples: [
      {
        title: 'End-to-End Request Model',
        detail: 'DNS lookup → TLS connect → Edge/CDN & Gateway → App server → Redis cache lookup → (on miss) Database.',
      },
    ],
  },
];
