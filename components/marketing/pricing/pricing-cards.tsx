"use client";

import * as React from "react";
import { Check, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import { appHref } from "@/lib/site";
import { SectionReveal } from "../section-reveal";
import type { PlanConfig } from "@/lib/api";

type Plan = {
  key: string;
  name: string;
  monthly: number | null;
  annual: number | null; // monthly equivalent if paid annually
  tagline: string;
  cta: { label: string; href: string };
  highlighted?: boolean;
  ribbon?: string;
  features: string[];
};

// Marketing copy (tagline, feature bullets, CTA) doesn't exist server-side —
// the backend only knows price + numeric caps. Keyed by the plan's stable
// `key` so it survives price/name edits made in the admin panel. Any plan
// key with no entry here (e.g. a brand-new tier an admin just added) still
// renders correctly via `fallbackCopy` below, just with generated bullets
// instead of hand-written ones.
const COPY: Record<
  string,
  Pick<Plan, "tagline" | "features" | "ribbon" | "highlighted">
> = {
  free: {
    tagline: "For small teams getting started.",
    features: [
      "Up to 5 members",
      "1 workspace, 3 projects",
      "Sprints + tasks + comments",
      "Audit log (30-day retention)",
      "Community support",
      "Self-hostable",
    ],
  },
  starter: {
    tagline: "For small teams ready to grow.",
    features: [
      "Everything in Free",
      "More workspaces + projects",
      "Priority email support",
      "Extended audit retention",
    ],
  },
  pro: {
    tagline: "For growing teams that ship weekly.",
    highlighted: true,
    ribbon: "Most popular",
    features: [
      "Everything in Starter",
      "Unlimited projects + workspaces",
      "AI insights (BYO model)",
      "Webhooks + API keys",
      "Email support",
      "1-year audit retention",
    ],
  },
  business: {
    tagline: "For companies with compliance needs.",
    features: [
      "Everything in Pro",
      "SSO-ready (OIDC)",
      "Custom roles + permissions",
      "Configurable audit retention",
      "Priority email support",
      "Quarterly business review",
    ],
  },
  enterprise: {
    tagline: "For teams that need control end-to-end.",
    features: [
      "Everything in Business",
      "SAML SSO + SCIM",
      "Dedicated support engineer",
      "On-prem / self-host option",
      "Custom data residency",
      "Procurement-friendly contracts",
    ],
  },
};

// Static fallback — used when the live API is unreachable (e.g. a cold
// start on a free-tier host) so the pricing page never renders empty for a
// visitor. Kept in sync in spirit with COPY above, not the source of truth.
const FALLBACK_PLANS: Plan[] = [
  { key: "free", name: "Free", monthly: 0, annual: 0, ...COPY.free, cta: { label: "Start free", href: appHref("/register") } },
  { key: "starter", name: "Starter", monthly: 9, annual: 7.2, ...COPY.starter, cta: { label: "Start Starter trial", href: appHref("/register?plan=starter") } },
  { key: "pro", name: "Pro", monthly: 49, annual: 39.2, ...COPY.pro, cta: { label: "Start Pro trial", href: appHref("/register?plan=pro") } },
  { key: "business", name: "Business", monthly: 99, annual: 79.2, ...COPY.business, cta: { label: "Start Business trial", href: appHref("/register?plan=business") } },
  { key: "enterprise", name: "Enterprise", monthly: null, annual: null, ...COPY.enterprise, cta: { label: "Contact sales", href: "/contact?intent=sales" } },
];

function fallbackFeatures(limits: PlanConfig["limits"]): string[] {
  const cap = (n: number | null, label: string) =>
    n === null ? `Unlimited ${label}` : `${n} ${label}`;
  return [
    cap(limits.workspaces, "workspaces"),
    cap(limits.projectsPerWorkspace, "projects / workspace"),
    cap(limits.seats, "seats"),
    cap(limits.apiKeys, "API keys"),
    cap(limits.webhooks, "webhooks"),
  ];
}

// "Enterprise" is priced $0 server-side (it's a "contact us" tier, not
// actually free) — every other $0 plan really is free. Everything else maps
// straight from priceCents.
function toPlan(p: PlanConfig): Plan {
  const copy = COPY[p.key];
  const isContactTier = p.key === "enterprise";
  const monthly = isContactTier ? null : p.priceCents / 100;
  return {
    key: p.key,
    name: p.name,
    monthly,
    annual: monthly == null ? null : Math.round(monthly * 0.8 * 100) / 100,
    tagline: copy?.tagline ?? `${p.name} plan.`,
    highlighted: copy?.highlighted,
    ribbon: copy?.ribbon,
    features: copy?.features ?? fallbackFeatures(p.limits),
    cta: isContactTier
      ? { label: "Contact sales", href: "/contact?intent=sales" }
      : {
          label: p.key === "free" ? "Start free" : `Start ${p.name} trial`,
          href: appHref(p.key === "free" ? "/register" : `/register?plan=${p.key}`),
        },
  };
}

function priceLabel(plan: Plan, billing: "monthly" | "annual") {
  if (plan.monthly == null) return null;
  const value = billing === "annual" ? plan.annual : plan.monthly;
  if (value === 0) return "$0";
  return `$${Number.isInteger(value) ? value : value!.toFixed(2)}`;
}

interface PricingCardsProps {
  /** Live plans from the backend; omit/empty to use the static fallback. */
  plans?: PlanConfig[] | null;
}

export function PricingCards({ plans }: PricingCardsProps) {
  const [billing, setBilling] = React.useState<"monthly" | "annual">("annual");
  const displayPlans: Plan[] =
    plans && plans.length > 0 ? plans.map(toPlan) : FALLBACK_PLANS;

  return (
    <section
      aria-labelledby="plans-h2"
      className="container-wide pt-4 pb-16 lg:pb-24"
    >
      <h2 id="plans-h2" className="sr-only">
        Plans
      </h2>

      {/* Billing toggle */}
      <div className="flex justify-center">
        <div
          role="tablist"
          aria-label="Billing period"
          className="inline-flex items-center p-1 rounded-full border border-border bg-surface text-sm"
        >
          {(["monthly", "annual"] as const).map((b) => (
            <button
              key={b}
              role="tab"
              aria-selected={billing === b}
              onClick={() => setBilling(b)}
              className={cn(
                "relative px-4 py-1.5 rounded-full transition-colors",
                billing === b
                  ? "bg-primary text-primary-fg shadow-sm"
                  : "text-muted hover:text-text"
              )}
            >
              {b === "monthly" ? "Monthly" : "Annual"}
              {b === "annual" && billing !== b && (
                <span className="ml-1.5 text-[10px] text-success font-medium">
                  −20%
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {displayPlans.map((p, i) => (
          <SectionReveal key={p.key} delay={i * 0.06}>
            <div
              className={cn(
                "group relative h-full overflow-hidden rounded-card border bg-surface p-6 flex flex-col",
                "transition-all duration-200 ease-out hover:-translate-y-1 hover:shadow-lg",
                p.highlighted
                  ? "border-primary ring-2 ring-primary/15 shadow-md"
                  : "border-border shadow-sm"
              )}
            >
              {p.highlighted && (
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-x-0 -top-24 h-40 opacity-70 blur-2xl transition-opacity duration-300 group-hover:opacity-100"
                  style={{
                    background:
                      "linear-gradient(135deg, color-mix(in oklab, var(--primary) 35%, transparent), color-mix(in oklab, var(--accent) 35%, transparent))",
                  }}
                />
              )}
              {p.ribbon && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-primary text-primary-fg shadow-sm">
                  <Sparkles className="h-3 w-3" aria-hidden />
                  {p.ribbon}
                </span>
              )}
              <h3 className="text-h4">{p.name}</h3>
              <p className="mt-2 text-sm text-muted min-h-10">
                {p.tagline}
              </p>

              <div className="mt-6">
                {p.monthly == null ? (
                  <span className="text-3xl font-bold tracking-[-0.02em] text-text">
                    Contact
                  </span>
                ) : (
                  <>
                    <span className="text-4xl font-bold tracking-[-0.02em] text-text">
                      {priceLabel(p, billing)}
                    </span>
                    <span className="ml-1 text-sm text-muted">
                      {p.monthly === 0 ? "forever" : "/ member / month"}
                    </span>
                    {billing === "annual" && p.monthly > 0 && (
                      <p className="mt-1 text-xs text-muted">
                        billed annually
                      </p>
                    )}
                  </>
                )}
              </div>

              <Button
                asChild
                className="mt-6 w-full"
                variant={p.highlighted ? "primary" : "secondary"}
              >
                <a href={p.cta.href}>{p.cta.label}</a>
              </Button>

              <ul className="mt-6 space-y-2.5 border-t border-border pt-5">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-text">
                    <Check
                      className="h-4 w-4 mt-0.5 text-primary shrink-0"
                      aria-hidden
                    />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          </SectionReveal>
        ))}
      </div>
    </section>
  );
}
