"use client";

import * as React from "react";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import { appHref } from "@/lib/site";

type Plan = {
  name: string;
  monthly: number | null;
  annual: number | null; // monthly equivalent if paid annually
  tagline: string;
  cta: { label: string; href: string };
  highlighted?: boolean;
  ribbon?: string;
  features: string[];
};

const PLANS: Plan[] = [
  {
    name: "Free",
    monthly: 0,
    annual: 0,
    tagline: "For small teams getting started.",
    cta: { label: "Start free", href: appHref("/register") },
    highlighted: true,
    ribbon: "Most popular",
    features: [
      "Up to 5 members",
      "1 workspace, 3 projects",
      "Sprints + tasks + comments",
      "Audit log (30-day retention)",
      "Community support",
      "Self-hostable",
    ],
  },
  {
    name: "Pro",
    monthly: 9,
    annual: 7.2,
    tagline: "For growing teams that ship weekly.",
    cta: { label: "Start Pro trial", href: appHref("/register?plan=pro") },
    features: [
      "Everything in Free",
      "Unlimited projects + workspaces",
      "AI insights (BYO model)",
      "Webhooks + API keys",
      "Email support",
      "1-year audit retention",
    ],
  },
  {
    name: "Business",
    monthly: 19,
    annual: 15.2,
    tagline: "For companies with compliance needs.",
    cta: {
      label: "Start Business trial",
      href: appHref("/register?plan=business"),
    },
    features: [
      "Everything in Pro",
      "SSO-ready (OIDC)",
      "Custom roles + permissions",
      "Configurable audit retention",
      "Priority email support",
      "Quarterly business review",
    ],
  },
  {
    name: "Enterprise",
    monthly: null,
    annual: null,
    tagline: "For teams that need control end-to-end.",
    cta: { label: "Contact sales", href: "/contact?intent=sales" },
    features: [
      "Everything in Business",
      "SAML SSO + SCIM",
      "Dedicated support engineer",
      "On-prem / self-host option",
      "Custom data residency",
      "Procurement-friendly contracts",
    ],
  },
];

function priceLabel(plan: Plan, billing: "monthly" | "annual") {
  if (plan.monthly == null) return null;
  const value = billing === "annual" ? plan.annual : plan.monthly;
  if (value === 0) return "$0";
  return `$${Number.isInteger(value) ? value : value!.toFixed(2)}`;
}

export function PricingCards() {
  const [billing, setBilling] = React.useState<"monthly" | "annual">("annual");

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
        {PLANS.map((p) => (
          <div
            key={p.name}
            className={cn(
              "relative rounded-[var(--radius-card)] border bg-surface p-6 flex flex-col",
              p.highlighted
                ? "border-primary ring-2 ring-primary/15 shadow-md"
                : "border-border shadow-sm"
            )}
          >
            {p.ribbon && (
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-primary text-primary-fg shadow-sm">
                {p.ribbon}
              </span>
            )}
            <h3 className="text-h4">{p.name}</h3>
            <p className="mt-2 text-sm text-muted min-h-[2.5rem]">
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
        ))}
      </div>
    </section>
  );
}
