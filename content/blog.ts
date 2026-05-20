export type ContentBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "quote"; text: string };

export type BlogPost = {
  slug: string;
  title: string;
  summary: string;
  date: string; // ISO yyyy-mm-dd
  readingMinutes: number;
  author: { name: string; role: string; initials: string; tone: string };
  tags: string[];
  body: ContentBlock[];
};

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "audit-grade-history",
    title:
      "How we built audit-grade history without slowing anything down",
    summary:
      "Append-only logs sound expensive. Here's the design that makes them feel free.",
    date: "2026-04-22",
    readingMinutes: 7,
    author: {
      name: "Dev Mehta",
      role: "Backend & Infra",
      initials: "DM",
      tone: "bg-emerald-500",
    },
    tags: ["engineering", "audit", "postgres"],
    body: [
      {
        type: "p",
        text: "When we started BuildFlow, we made one rule about the audit log: it cannot be opt-in, and it cannot make the app feel slower. Both rules sound easy. Neither is.",
      },
      {
        type: "p",
        text: "An audit log that fires only when someone toggles it on is not an audit log — it's a feature you forget to turn on before the breach. So we wired ours into every mutation path at the data-access layer. Every create, update, delete, role change, or invitation gets a row in audit_events, in the same transaction as the operation it describes.",
      },
      {
        type: "h2",
        text: "Same transaction, different latency budget",
      },
      {
        type: "p",
        text: "The naive version writes a JSON blob with the full before/after of every mutation. That doubles write amplification and tanks p95 latency. We separated the hot path (a thin event with ids and op codes) from the cold path (a deferred materialization job that joins back to the entity at read time).",
      },
      {
        type: "ul",
        items: [
          "Hot path: write a ~120-byte event row, indexed by (workspace_id, created_at).",
          "Cold path: a background job hydrates a `audit_events_materialized` view for export and search.",
          "Reads: filtered by tenant and time, paginated by id, never by offset.",
        ],
      },
      {
        type: "h2",
        text: "Append-only is a discipline, not a column",
      },
      {
        type: "p",
        text: "We enforce append-only at three layers: a Postgres RULE that blocks UPDATE/DELETE on the table, a check at the ORM layer that fails the migration if anyone adds a destructive trigger, and an integration test that tries to mutate a historical row and asserts that it cannot.",
      },
      {
        type: "quote",
        text: "If you can't delete an audit row, you can't quietly delete the truth.",
      },
      {
        type: "h2",
        text: "What we'd do differently",
      },
      {
        type: "p",
        text: "We'd start with the partition strategy on day one. Going from a single audit_events table to monthly partitions was a multi-week project we could have avoided. If you're building an audit log today: partition by month, index by (workspace_id, event_time), and write the export job before you write the UI for it.",
      },
    ],
  },
  {
    slug: "calm-software-design-principles",
    title: "Calm software, loud results: our design principles",
    summary:
      "Six tiny rules that quietly add up to a product that feels different.",
    date: "2026-03-14",
    readingMinutes: 5,
    author: {
      name: "Sara Jin",
      role: "Design & Frontend",
      initials: "SJ",
      tone: "bg-cyan-500",
    },
    tags: ["design", "product"],
    body: [
      {
        type: "p",
        text: "The first time someone said BuildFlow felt 'quieter' than the tool they replaced, we knew the design was working. Here are the six rules that make it feel that way.",
      },
      {
        type: "h2",
        text: "1. Default to muted",
      },
      {
        type: "p",
        text: "Color is a tool, not a vibe. We reserve our brand indigo for one thing per screen — usually the primary action — and let everything else recede into greys. The eye lands on what matters because there is only one place for it to land.",
      },
      {
        type: "h2",
        text: "2. Type does the work",
      },
      {
        type: "p",
        text: "Headlines are tight (-0.02em), bodies have honest line-height (1.6), and we never use more than four weights of Inter on a single screen. Hierarchy through type beats hierarchy through color in 9 out of 10 designs.",
      },
      {
        type: "h2",
        text: "3. Motion has a job",
      },
      {
        type: "p",
        text: "Every animation must answer 'what does this teach the user?' Sliding the active tab indicator teaches that tabs moved. Bouncing icons teach nothing. So we don't ship bouncing icons.",
      },
      {
        type: "h2",
        text: "4. Notifications are opt-in",
      },
      {
        type: "p",
        text: "Defaults compound. If new users land in a workspace with notifications on for every thread and every reaction, the product feels noisy forever. We default to off, and let users turn things on as they need them.",
      },
      {
        type: "h2",
        text: "5. Empty states earn their keep",
      },
      {
        type: "p",
        text: "An empty board is a chance to teach. We use empty states to show one example, one CTA, and zero illustrations of cartoon astronauts. The astronaut doesn't make me create a project.",
      },
      {
        type: "h2",
        text: "6. The audit log is part of the UI, not buried",
      },
      {
        type: "p",
        text: "Every page has a small, tasteful link to the relevant slice of the audit log. People who care about it find it. People who don't aren't distracted by it. Both groups stop asking us for change logs.",
      },
    ],
  },
  {
    slug: "why-postgres-prisma",
    title: "Why we chose Postgres + Prisma over the rest",
    summary:
      "Boring tools, sharp edges. Why our stack is so unfashionable on purpose.",
    date: "2026-02-01",
    readingMinutes: 6,
    author: {
      name: "Repon Mia",
      role: "Founder & Engineering",
      initials: "RM",
      tone: "bg-indigo-500",
    },
    tags: ["engineering", "stack"],
    body: [
      {
        type: "p",
        text: "When we picked the BuildFlow stack, the temptation was to chase what's hot — distributed SQL, a fancy edge runtime, a NoSQL store with a marketing budget. We picked Postgres and Prisma. Here's the boring reasoning.",
      },
      {
        type: "h2",
        text: "Postgres because we are not Google",
      },
      {
        type: "p",
        text: "BuildFlow will, plausibly, never have a workload that one well-tuned Postgres can't handle. Multi-region distributed SQL is a great answer to a question we don't have. A single primary with read replicas, partitioned tables for the audit log, and pgvector for AI insights is enough.",
      },
      {
        type: "h2",
        text: "Prisma because schema drift is the slow killer",
      },
      {
        type: "p",
        text: "We've all worked in codebases where the database and the type definitions slowly diverged. Prisma's generated types and migrations keep us honest. Prisma is not perfect — its query patterns sometimes need raw SQL escape hatches — but its drift-prevention property is worth the trade.",
      },
      {
        type: "ul",
        items: [
          "Single source of truth: schema.prisma",
          "Generated types in CI block builds when the schema drifts.",
          "Raw SQL is allowed and audited — we don't pretend we don't need it.",
        ],
      },
      {
        type: "h2",
        text: "What we'd avoid telling our past selves",
      },
      {
        type: "p",
        text: "Don't fight the stack to look modern. Boring tools with sharp edges beat exciting tools with dull ones. Every hour we didn't spend re-implementing a join was an hour we spent on the audit log, the AI pipeline, or the part of the product the customer actually sees.",
      },
    ],
  },
];

export function getPost(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((p) => p.slug === slug);
}

export function listPosts(): BlogPost[] {
  return [...BLOG_POSTS].sort((a, b) => (a.date > b.date ? -1 : 1));
}
