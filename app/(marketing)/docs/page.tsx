import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, Rocket, Webhook, ShieldCheck } from "lucide-react";
import { PageHero } from "@/components/marketing/page-hero";
import { Card, CardContent } from "@/components/ui/card";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Docs",
  description:
    "BuildFlow documentation: getting started, API reference, webhooks, and security.",
  path: "/docs",
});

const SECTIONS = [
  {
    icon: Rocket,
    title: "Getting started",
    body: "Stand up your first workspace and invite the team in 10 minutes.",
    href: "/docs/getting-started",
  },
  {
    icon: BookOpen,
    title: "Concepts",
    body: "Workspaces, projects, sprints, tasks, roles, and the audit log.",
    href: "/docs/concepts",
  },
  {
    icon: Webhook,
    title: "API & webhooks",
    body: "REST endpoints, scoped keys, HMAC-signed webhooks, retries.",
    href: "/docs/api",
  },
  {
    icon: ShieldCheck,
    title: "Security & compliance",
    body: "Auth model, audit log, soft-delete, retention, export.",
    href: "/security",
  },
];

export default function DocsPage() {
  return (
    <>
      <PageHero
        eyebrow="Documentation"
        title="Read once. Refer back never (or whenever)."
        subtitle="Concise docs that match the way BuildFlow works — no padding, no marketing."
      />
      <section className="container-wide pb-24 lg:pb-32">
        <div className="grid sm:grid-cols-2 gap-5">
          {SECTIONS.map((s) => (
            <Link
              key={s.title}
              href={s.href}
              className="group block focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring rounded-[var(--radius-card)]"
            >
              <Card className="h-full group-hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary border border-primary/15">
                    <s.icon className="h-5 w-5" aria-hidden />
                  </span>
                  <h2 className="mt-4 text-h4">{s.title}</h2>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted">
                    {s.body}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary">
                    Open <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                  </span>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>

        <p className="mt-12 text-sm text-muted">
          Looking for the API reference?{" "}
          <Link href="/docs/api" className="text-primary hover:underline">
            See the API docs →
          </Link>
        </p>
      </section>
    </>
  );
}
