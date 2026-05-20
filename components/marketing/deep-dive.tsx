import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { SectionReveal } from "./section-reveal";
import { cn } from "@/lib/cn";

type Row = {
  eyebrow: string;
  title: string;
  body: string[];
  bullets: string[];
  href: string;
  visual: React.ReactNode;
};

function PlanSprintVisual() {
  const days = Array.from({ length: 14 });
  return (
    <div className="rounded-[16px] border border-border bg-surface p-5 shadow-md">
      <div className="flex items-center justify-between text-xs">
        <span className="font-semibold text-text">Sprint 12 burndown</span>
        <span className="text-muted">Day 6 / 14</span>
      </div>
      <div className="mt-4 grid grid-cols-14 gap-1 items-end h-32" style={{ gridTemplateColumns: "repeat(14, minmax(0, 1fr))" }}>
        {days.map((_, i) => {
          const pct = Math.max(8, 100 - i * 7 + (i % 3 === 0 ? 6 : 0));
          const isFuture = i >= 6;
          return (
            <div
              key={i}
              className={cn(
                "rounded-sm",
                isFuture
                  ? "bg-border"
                  : "bg-gradient-to-t from-primary to-accent"
              )}
              style={{ height: `${pct}%` }}
              aria-hidden
            />
          );
        })}
      </div>
      <div className="mt-3 flex items-center justify-between text-[11px] text-muted">
        <span>32 pts left</span>
        <span className="text-success">On track</span>
      </div>
    </div>
  );
}

function AIInsightsVisual() {
  const items = [
    { tone: "warning", label: "Sprint risk", body: "3 high-priority tasks idle > 48h" },
    { tone: "primary", label: "Blocker", body: "PR #142 needs review from @sj" },
    { tone: "success", label: "Summary", body: "12 tasks completed this week, +18%" },
  ] as const;
  return (
    <div className="rounded-[16px] border border-border bg-surface p-5 shadow-md">
      <div className="flex items-center justify-between text-xs">
        <span className="font-semibold text-text">AI insights · today</span>
        <span className="text-muted">Local model</span>
      </div>
      <ul className="mt-4 space-y-2">
        {items.map((it) => {
          const tone =
            it.tone === "warning"
              ? "border-warning/30 bg-warning/5"
              : it.tone === "primary"
              ? "border-primary/30 bg-primary/5"
              : "border-success/30 bg-success/5";
          const dot =
            it.tone === "warning"
              ? "bg-warning"
              : it.tone === "primary"
              ? "bg-primary"
              : "bg-success";
          return (
            <li
              key={it.label}
              className={cn("rounded-md border p-3 flex items-start gap-3", tone)}
            >
              <span className={cn("h-1.5 w-1.5 mt-2 rounded-full shrink-0", dot)} />
              <div>
                <p className="text-[12px] font-semibold text-text">{it.label}</p>
                <p className="text-[12px] text-muted">{it.body}</p>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function AuditVisual() {
  const rows = [
    { who: "Sara J.", what: "updated", target: "Task #142 status", when: "2m" },
    { who: "Dev M.", what: "created", target: "API key (sk_live_…)", when: "11m" },
    { who: "Repon M.", what: "invited", target: "alex@acme.io as Member", when: "1h" },
    { who: "Sara J.", what: "deleted", target: "Project 'Legacy'", when: "3h" },
  ];
  return (
    <div className="rounded-[16px] border border-border bg-surface p-5 shadow-md">
      <div className="flex items-center justify-between text-xs">
        <span className="font-semibold text-text">Audit log</span>
        <span className="text-muted">Append-only · exportable</span>
      </div>
      <div className="mt-4 divide-y divide-border">
        {rows.map((r) => (
          <div key={r.target} className="py-2.5 text-[12px] grid grid-cols-12 gap-2">
            <span className="col-span-3 truncate font-medium text-text">{r.who}</span>
            <span className="col-span-1 text-muted">{r.what}</span>
            <span className="col-span-6 truncate text-text">{r.target}</span>
            <span className="col-span-2 text-right text-muted">{r.when}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

const ROWS: Row[] = [
  {
    eyebrow: "Plan in sprints",
    title: "A sprint board that respects the work — and the worker.",
    body: [
      "Plan and run sprints in a single, calm view. Drag, estimate, and reorder. Burndown updates live as your team ships.",
      "Retro-friendly. Cycle history, velocity trends, and unresolved carry-overs are one click away — no separate report tool needed.",
    ],
    bullets: [
      "Auto burndown and velocity tracking",
      "Carry-over with one-click rollover",
      "Cycle retro template baked in",
    ],
    href: "/features/sprints",
    visual: <PlanSprintVisual />,
  },
  {
    eyebrow: "AI without the lock-in",
    title: "AI insights without paid AI.",
    body: [
      "Sprint risk. Blockers. Standup summaries. All generated on free, open-source models — Llama, Mistral, or your own — via Ollama or a free Groq tier.",
      "Your data stays in your tenancy. Nothing is trained on your tasks. Self-hosters keep the whole pipeline on their hardware.",
    ],
    bullets: [
      "Pick your provider, or run local",
      "Per-workspace AI on/off switch",
      "Never trained on customer data",
    ],
    href: "/features/ai-insights",
    visual: <AIInsightsVisual />,
  },
  {
    eyebrow: "Audit & compliance",
    title: "Audit-grade history, built in from day one.",
    body: [
      "Every mutation — creates, edits, deletes, role changes, invitations — written to an append-only log. Searchable, filterable, exportable.",
      "Soft-delete by default. One-click restore. Retention controls per workspace. SOC2-ready out of the box, GDPR delete in one click.",
    ],
    bullets: [
      "Append-only and signed",
      "Soft-delete + restore on every entity",
      "Configurable retention per workspace",
    ],
    href: "/security",
    visual: <AuditVisual />,
  },
];

export function DeepDive() {
  return (
    <section aria-label="Feature deep dive" className="py-24 lg:py-32">
      <div className="container-wide flex flex-col gap-24 lg:gap-32">
        {ROWS.map((row, i) => {
          const reverse = i % 2 === 1;
          return (
            <SectionReveal
              key={row.title}
              className={cn(
                "grid lg:grid-cols-12 gap-10 lg:gap-12 items-center"
              )}
            >
              <div
                className={cn(
                  "lg:col-span-6",
                  reverse && "lg:order-2"
                )}
              >
                <p className="eyebrow">{row.eyebrow}</p>
                <h3 className="text-h3 mt-3 text-balance">{row.title}</h3>
                {row.body.map((p, idx) => (
                  <p
                    key={idx}
                    className="mt-4 text-[16px] leading-relaxed text-muted"
                  >
                    {p}
                  </p>
                ))}
                <ul className="mt-6 space-y-2">
                  {row.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2 text-sm text-text">
                      <Check className="h-4 w-4 mt-0.5 text-success shrink-0" aria-hidden />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href={row.href}
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline underline-offset-4"
                >
                  Learn more <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                </Link>
              </div>

              <div
                className={cn(
                  "lg:col-span-6",
                  reverse && "lg:order-1"
                )}
              >
                {row.visual}
              </div>
            </SectionReveal>
          );
        })}
      </div>
    </section>
  );
}
