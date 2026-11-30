import type { Comment } from '../types/posts'

export const mockComments: Comment[] = [
  {
    id: 1,
    author: {
      id: 10,
      name: 'David Lindqvist',
      initials: 'DL',
      role: 'Principal Infrastructure Architect @ CloudScale',
      verified: true,
    },
    createdAtLabel: '1h ago',
    likes: 42,
    body: "The section on 'rehearsed failure recovery' hits the nail on the head. Most teams engineer distributed transactions around the happy path and two-phase commit, then discover that network partitions degrade their latency budget into oblivion. We replaced distributed locking with idempotent journal writes and asynchronous reconciliation runs. It cut 70% of transient outages.",
    replies: [
      {
        id: 2,
        author: { id: 1, name: 'Maya Chen', initials: 'MC', role: 'Distributed Systems', verified: true },
        createdAtLabel: '45m ago',
        likes: 19,
        isPostAuthor: true,
        body: "Exactly, David. Idempotent state transition journals turn an operational nightmare into an auditable rewind-and-replay mechanism. When consistency isn't synchronous, your UI must treat 'in-flight' as a first-class state.",
        replies: [],
      },
    ],
  },
  {
    id: 3,
    author: {
      id: 11,
      name: 'Siddharth Rao',
      initials: 'SR',
      role: 'Staff Reliability Engineer @ FinCore',
      verified: true,
    },
    createdAtLabel: '1h ago',
    likes: 27,
    body: "The point about 'writing down which mistakes your users can tolerate' should be mandatory reading in systems design interviews. In financial settlement, delay is acceptable and silent divergence is catastrophic. In telemetry, partial data loss is fine and backpressure stalling ingestion is unacceptable. Alignment on failure criteria precedes schema design.",
    replies: [],
  },
  {
    id: 4,
    author: {
      id: 12,
      name: 'Elena Kostas',
      initials: 'EK',
      role: 'Site Reliability Lead @ Meridian',
      verified: true,
    },
    createdAtLabel: '2h ago',
    likes: 12,
    body: 'We learned this the expensive way. Our first attempt optimized for throughput and ignored failure semantics; the second one started from a written failure budget and shipped in half the time. The document was the design.',
    replies: [],
  },
]