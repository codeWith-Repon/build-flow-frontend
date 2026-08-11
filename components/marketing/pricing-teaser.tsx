import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { SectionReveal } from "./section-reveal";
import type { PlanConfig } from "@/lib/api";

type Teaser = { key: string; plan: string; price: string; note: string };

// Static fallback, and the source for `note` (marketing copy the backend
// doesn't have) — kept for the same 4 keys the teaser highlights. The full
// /pricing page shows every active tier; this is a "starting from" preview.
const FALLBACK: Teaser[] = [
  { key: "free", plan: "Free", price: "$0", note: "Up to 5 members" },
  { key: "pro", plan: "Pro", price: "$9", note: "per member / month" },
  { key: "business", plan: "Business", price: "$19", note: "per member / month" },
  { key: "enterprise", plan: "Enterprise", price: "Contact", note: "Self-host & SSO" },
];

const NOTE_BY_KEY: Record<string, string> = {
  free: "Up to 5 members",
  starter: "per member / month",
  pro: "per member / month",
  business: "per member / month",
  enterprise: "Self-host & SSO",
};

function fromLive(plans: PlanConfig[]): Teaser[] {
  const byKey = new Map(plans.map((p) => [p.key, p]));
  return FALLBACK.map((fallback) => {
    const live = byKey.get(fallback.key);
    if (!live) return fallback;
    const isEnterprise = live.key === "enterprise";
    const price = isEnterprise
      ? "Contact"
      : `$${Math.round(live.priceCents / 100)}`;
    return {
      key: live.key,
      plan: live.name,
      price,
      note: NOTE_BY_KEY[live.key] ?? "per member / month",
    };
  });
}

export function PricingTeaser({ plans }: { plans?: PlanConfig[] | null }) {
  const teasers = plans && plans.length > 0 ? fromLive(plans) : FALLBACK;

  return (
    <section aria-labelledby="pricing-teaser-h2" className="py-24 lg:py-32">
      <div className="container-wide">
        <SectionReveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div className="max-w-2xl">
            <p className="eyebrow">Pricing</p>
            <h2 id="pricing-teaser-h2" className="text-h2 mt-3">
              Honest pricing. No seat traps.
            </h2>
          </div>
          <Link
            href="/pricing"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline underline-offset-4"
          >
            See full pricing <ArrowRight className="h-3.5 w-3.5" aria-hidden />
          </Link>
        </SectionReveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {teasers.map((t) => (
            <SectionReveal key={t.key}>
              <Card className="h-full hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <p className="text-sm font-semibold text-text">{t.plan}</p>
                  <p className="mt-3 text-3xl font-bold tracking-[-0.02em] text-text">
                    {t.price}
                  </p>
                  <p className="mt-1 text-xs text-muted">{t.note}</p>
                </CardContent>
              </Card>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
