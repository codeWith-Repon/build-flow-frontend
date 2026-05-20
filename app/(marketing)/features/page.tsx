import type { Metadata } from "next";
import Link from "next/link";
import {
  LayoutDashboard,
  FolderKanban,
  Timer,
  CheckSquare,
  Tag,
  Clock,
  Paperclip,
  MessageSquare,
  Bell,
  ShieldCheck,
  Webhook,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { PageHero } from "@/components/marketing/page-hero";
import { CtaBand } from "@/components/marketing/cta-band";
import { Button } from "@/components/ui/button";
import { buildMetadata } from "@/lib/seo";
import { appHref } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Features",
  description:
    "BuildFlow is a calm, fast project workspace: workspaces, sprints, tasks with depth, audit-grade history, and AI insights you can self-host.",
  path: "/features",
});

type Section = {
  slug: string;
  icon: LucideIcon;
  title: string;
  body: string[];
  bullets: string[];
};

const SECTIONS: Section[] = [
  {
    slug: "workspaces",
    icon: LayoutDashboard,
    title: "Workspaces",
    body: [
      "A workspace is your team's home. One company, one billing surface, one audit log. Each workspace has its own member list, roles, and tenant-isolated data.",
      "Switch between workspaces in a single keystroke. No context-loss, no re-login. Owners can spin up a new workspace in 10 seconds.",
    ],
    bullets: [
      "Tenant-isolated data and audit log",
      "Owner / admin / billing / member / guest roles",
      "Instant switching with command-K",
    ],
  },
  {
    slug: "projects",
    icon: FolderKanban,
    title: "Projects",
    body: [
      "Projects scope work without locking you in. Move a task between projects without losing comments, history, or attachments.",
      "Every project has its own backlog, sprint cadence, labels, and views. Archive a project — never delete by accident — and restore in one click.",
    ],
    bullets: [
      "Per-project backlogs, labels, and views",
      "Move tasks between projects, history intact",
      "Soft-delete with one-click restore",
    ],
  },
  {
    slug: "sprints",
    icon: Timer,
    title: "Sprints & velocity",
    body: [
      "Plan in sprints with a drag-and-drop board. Burndown updates live. Velocity is computed from real cycle data, not vibes.",
      "Cycle retros are built in. Carry-overs roll over with a click. Unblock standups by having yesterday's progress already summarized.",
    ],
    bullets: [
      "Live burndown and velocity charts",
      "One-click carry-over and rollover",
      "Cycle retro built in, no separate tool",
    ],
  },
  {
    slug: "tasks",
    icon: CheckSquare,
    title: "Tasks with depth",
    body: [
      "Tasks aren't just rows in a spreadsheet. Each one has rich comments, time logs, attachments, labels, custom priorities, and a full activity timeline.",
      "Linked tasks, sub-tasks, and dependencies are first-class. Cross-project relations don't break when you move things around.",
    ],
    bullets: [
      "Rich comments, time logs, attachments",
      "Sub-tasks and cross-project dependencies",
      "Full activity timeline on every task",
    ],
  },
  {
    slug: "labels",
    icon: Tag,
    title: "Labels & priorities",
    body: [
      "Custom labels per project. Bring your own taxonomy without hacking around a fixed schema.",
      "Priorities are configurable: pick high/med/low, P0–P3, or your own scale. We don't tell you how to triage.",
    ],
    bullets: [
      "Per-project label sets",
      "Custom priority scales",
      "Color-coded for quick scanning",
    ],
  },
  {
    slug: "time",
    icon: Clock,
    title: "Time tracking",
    body: [
      "Log time on a task in seconds. Aggregate by user, label, sprint, or project. Export anywhere as CSV.",
      "Time is a value, not a feature flag — it ships with every plan, including Free.",
    ],
    bullets: [
      "One-click start / stop timers",
      "Aggregate by user, label, sprint",
      "Export to CSV anytime",
    ],
  },
  {
    slug: "attachments",
    icon: Paperclip,
    title: "Attachments",
    body: [
      "Drop files into tasks and comments. Images render inline; PDFs preview in place. Storage is tenant-scoped.",
      "Bring your own object store (S3-compatible) if you self-host. No egress lock-in.",
    ],
    bullets: [
      "Inline previews for images and PDFs",
      "Tenant-scoped, per-workspace quotas",
      "S3-compatible BYO storage for self-host",
    ],
  },
  {
    slug: "comments",
    icon: MessageSquare,
    title: "Comments",
    body: [
      "Threaded, markdown-aware comments with mentions. Edits are versioned — no silent rewriting of history.",
      "Resolve and reopen threads inline, like you would on a code review.",
    ],
    bullets: [
      "Markdown + mentions + reactions",
      "Versioned edits, full diff in audit log",
      "Resolve / reopen threads inline",
    ],
  },
  {
    slug: "notifications",
    icon: Bell,
    title: "Notifications",
    body: [
      "Opt-in by default. You set the surface — in-app, email digest, or off entirely. Per-project mute and per-thread mute are both first-class.",
      "We will not page you because someone added an emoji reaction.",
    ],
    bullets: [
      "In-app, email digest, or off",
      "Per-project and per-thread mute",
      "No vanity pings, ever",
    ],
  },
  {
    slug: "audit",
    icon: ShieldCheck,
    title: "Audit-grade history",
    body: [
      "Every mutation — creates, edits, deletes, role changes, invitations, API key issuance — written to an append-only log. Searchable and filterable.",
      "Export the full log to JSON or CSV. Retention windows are configurable per workspace.",
    ],
    bullets: [
      "Append-only, signed entries",
      "Per-workspace retention controls",
      "Export to JSON / CSV anytime",
    ],
  },
  {
    slug: "api",
    icon: Webhook,
    title: "API keys & webhooks",
    body: [
      "First-party REST API with scoped keys. Issue, rotate, and revoke from the dashboard. Every key is rate-limited and logged.",
      "Webhooks for every mutation event. HMAC-signed payloads, replay protection, configurable retries.",
    ],
    bullets: [
      "Scoped, rotatable API keys",
      "HMAC-signed webhooks with retries",
      "Rate limits and full audit on every call",
    ],
  },
  {
    slug: "ai-insights",
    icon: Sparkles,
    title: "AI insights",
    body: [
      "Sprint risk, blockers, and standup summaries — generated on free, open-source models like Llama and Mistral via Ollama, or Groq's free tier.",
      "Self-hosters keep the entire pipeline on their hardware. Cloud users can switch providers at any time. Your data is never trained on.",
    ],
    bullets: [
      "Local-first; Ollama, Groq, or BYO",
      "Per-workspace AI on/off switch",
      "Never trained on customer data",
    ],
  },
];

export default function FeaturesPage() {
  return (
    <>
      <PageHero
        eyebrow="Features"
        title="Quiet software, loud results."
        subtitle="A complete project workspace — tasks, sprints, audit, AI — that gets out of your way."
      />

      <section className="border-y border-border bg-surface-2/40">
        <nav
          aria-label="On this page"
          className="container-wide py-3 overflow-x-auto"
        >
          <ul className="flex gap-4 text-sm whitespace-nowrap">
            {SECTIONS.map((s) => (
              <li key={s.slug}>
                <a
                  href={`#${s.slug}`}
                  className="text-muted hover:text-text transition-colors"
                >
                  {s.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </section>

      <div className="container-wide py-16 lg:py-24 flex flex-col gap-20">
        {SECTIONS.map((s) => (
          <section
            key={s.slug}
            id={s.slug}
            aria-labelledby={`${s.slug}-h2`}
            className="scroll-mt-24 grid lg:grid-cols-12 gap-8 lg:gap-12"
          >
            <div className="lg:col-span-4">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary border border-primary/15">
                <s.icon className="h-5 w-5" aria-hidden />
              </span>
              <h2 id={`${s.slug}-h2`} className="text-h3 mt-4">
                {s.title}
              </h2>
            </div>
            <div className="lg:col-span-8">
              {s.body.map((p, i) => (
                <p
                  key={i}
                  className="text-[16px] leading-relaxed text-muted not-first:mt-4 first:mt-0"
                  style={{ marginTop: i === 0 ? 0 : "1rem" }}
                >
                  {p}
                </p>
              ))}
              <ul className="mt-6 space-y-2">
                {s.bullets.map((b) => (
                  <li
                    key={b}
                    className="flex items-start gap-2 text-sm text-text"
                  >
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex items-center gap-3">
                <Button asChild size="sm">
                  <a href={appHref("/register")}>Try it free</a>
                </Button>
                <Link
                  href={`/features/${s.slug}`}
                  className="text-sm font-medium text-primary hover:underline underline-offset-4"
                >
                  Read deep dive →
                </Link>
              </div>
            </div>
          </section>
        ))}
      </div>

      <CtaBand />
    </>
  );
}
