import type { LearningTopic } from '../types';

export const databasesScalingTopics: LearningTopic[] = [
  {
    id: 'sd-12-partitioning',
    title: '12. Database Partitioning',
    status: 'Applied',
    updatedAt: 'Dec 2026',
    summary:
      'Splits a large table within one server into manageable parts (Horizontal, Vertical, or Hybrid) so queries prune unrelated data.',
    takeaways: [
      'Horizontal splits rows (e.g. Orders 2024, 2025, 2026); Vertical splits columns (hot profile fields vs heavy blobs).',
      'Placement rules: Range (ordered intervals), List (India, USA, Japan), or Hash (e.g. user_id mod 4).',
      'Partition pruning only helps when the query specifies the partition key.',
    ],
    examples: [
      {
        title: 'Worked Hash (user_id mod 4)',
        detail: '12 → P0 (0), 13 → P1 (1), 25 → P1 (1), 26 → P2 (2).',
      },
    ],
  },
  {
    id: 'sd-13-sharding-replication',
    title: '13. Sharding & Replication',
    status: 'Applied',
    updatedAt: 'Dec 2026',
    summary:
      'Sharding distributes different subsets of data across nodes; replication maintains copies of the same data for resilience and read scaling.',
    takeaways: [
      'Sharding spreads storage and write/read load, but adds shard routing, rebalancing, and cross-shard query complexity.',
      'Leader-follower replication: sync waits for confirmation; async reduces write latency but introduces replication lag.',
      'Replication is not a replacement for backups.',
    ],
    examples: [
      {
        title: 'Range Shards + Replicas',
        detail: 'Shard 1 (Users A–F) → Replica 1; Shard 2 (G–M) → Replica 2; Shard 3 (N–Z) → Replica 3.',
      },
    ],
  },
  {
    id: 'sd-14-sql-vs-nosql',
    title: '14. Choosing SQL & NoSQL Storage',
    status: 'Applied',
    updatedAt: 'Dec 2026',
    summary:
      'Choose storage from data shape, query patterns, transaction requirements, and freshness — modern systems often mix multiple models.',
    takeaways: [
      'Relational (PostgreSQL/MySQL) fits structured records, joins, and ACID transactions (orders, payments, seat inventory).',
      'NoSQL groups Document, Key-Value, Wide-Column, and Graph models; some NoSQL engines also support transactions.',
    ],
    examples: [
      {
        title: 'Mixed E-Commerce Storage',
        detail: 'PostgreSQL (orders/payments) + Document DB (product attributes) + Redis (sessions) + Object Storage/CDN (images/video).',
      },
    ],
  },
  {
    id: 'sd-15-document-db',
    title: '15. Document Databases & Product Metadata',
    status: 'Applied',
    updatedAt: 'Dec 2026',
    summary:
      'Stores flexible JSON/BSON documents with varying attributes per category without sparse relational tables.',
    takeaways: [
      'Embed bounded sub-documents normally read together (e.g. phone storage variants); reference separate records when they grow independently.',
      'Store large media in object storage + CDN, keeping only the image_ref/URL in the document.',
      'MongoDB has a 16 MiB per-document BSON limit — never put an entire catalogue into one growing document.',
    ],
  },
  {
    id: 'sd-16-key-value-db',
    title: '16. Key-Value Databases',
    status: 'Applied',
    updatedAt: 'Dec 2026',
    summary:
      'Associates unique keys with values for O(1) point lookups (carts, sessions, cached recommendations).',
    takeaways: [
      'Writing an existing key replaces/updates its value within the namespace.',
      'Fast point lookup does not imply efficient analytics or multi-table joins.',
    ],
    examples: [
      {
        title: 'Hashing Intuition (key mod 6)',
        detail: '2 mod 6 = 2 and 8 mod 6 = 2 (collisions resolved by comparing keys). Keys: cart:user_42, session:opaque_id.',
      },
    ],
  },
  {
    id: 'sd-17-wide-column',
    title: '17. Wide-Column & Analytical Storage',
    status: 'Building',
    updatedAt: 'Dec 2026',
    summary:
      'Wide-column stores (Cassandra, HBase, Bigtable) organize data by partition key and clustering keys around known query paths.',
    takeaways: [
      'OLTP = transactional operational records; OLAP = analytical aggregations over large datasets.',
      'Columnar scans read only needed columns (e.g. salary) without scanning unrelated fields (name, department).',
      'In Cassandra, plan partition keys and sizes carefully — arbitrary joins are not efficient.',
    ],
  },
  {
    id: 'sd-18-graph-db',
    title: '18. Graph Databases & Connected Data',
    status: 'Exploring',
    updatedAt: 'Dec 2026',
    summary:
      'Represents entities as nodes and relationships as edges (Neo4j, Amazon Neptune) for direct relationship traversal.',
    takeaways: [
      'Ideal for social networks, recommendations, fraud rings, routing, and knowledge graphs.',
      'Expresses multi-hop traversals directly without chaining multiple relational joins.',
    ],
    examples: [
      {
        title: 'Connected Query',
        detail: 'Rahul —[friend]→ Priya —[works at]→ TCS. Querying "Rahul’s friend at TCS in Jaipur" tests friendship, workplace, and residence edges.',
      },
    ],
  },
];
