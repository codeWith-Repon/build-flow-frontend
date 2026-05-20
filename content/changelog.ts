import type { ContentBlock } from "./blog";

export type ChangelogTag = "feature" | "fix" | "improvement" | "security";

export type ChangelogEntry = {
  slug: string;
  date: string;
  title: string;
  tags: ChangelogTag[];
  body: ContentBlock[];
};

export const CHANGELOG: ChangelogEntry[] = [
  {
    slug: "ai-insights-launched",
    date: "2026-05-12",
    title: "AI insights launched",
    tags: ["feature"],
    body: [
      {
        type: "p",
        text: "Sprint risk, blockers, and standup summaries are now available on Pro and above. Local-first: bring your own Ollama, point at Groq's free tier, or wire up any OpenAI-compatible endpoint.",
      },
      {
        type: "ul",
        items: [
          "Per-workspace AI on/off switch",
          "Generated summaries are export-friendly",
          "Never trained on customer data",
        ],
      },
    ],
  },
  {
    slug: "webhooks-ga",
    date: "2026-04-29",
    title: "Webhooks GA",
    tags: ["feature"],
    body: [
      {
        type: "p",
        text: "Webhooks are out of beta. Every mutation now ships HMAC-signed payloads with replay protection, exponential-backoff retries, and a per-endpoint dead-letter queue you can replay from the dashboard.",
      },
    ],
  },
  {
    slug: "audit-retention-controls",
    date: "2026-04-09",
    title: "Audit retention controls",
    tags: ["feature", "security"],
    body: [
      {
        type: "p",
        text: "Workspace owners can now configure audit-log retention from 30 days to forever (Business and above). Soft-deleted entities respect the same window; restore is one click until the window closes.",
      },
    ],
  },
  {
    slug: "subscription-tiers",
    date: "2026-03-21",
    title: "Subscription tiers",
    tags: ["improvement"],
    body: [
      {
        type: "p",
        text: "Plans are simpler. Free covers small teams forever. Pro adds AI insights and webhooks. Business adds SSO-readiness and configurable retention. Enterprise stays Contact, with SAML/SCIM and self-host.",
      },
    ],
  },
  {
    slug: "public-invitation-links",
    date: "2026-02-28",
    title: "Public invitation links",
    tags: ["feature"],
    body: [
      {
        type: "p",
        text: "Invites now resolve to a public, brand-aware preview page. Recipients see what they're being invited to, by whom, and to which role — before they ever hit the login screen.",
      },
    ],
  },
];

export function listChangelog(): ChangelogEntry[] {
  return [...CHANGELOG].sort((a, b) => (a.date > b.date ? -1 : 1));
}

export function getChangelogEntry(slug: string) {
  return CHANGELOG.find((c) => c.slug === slug);
}
