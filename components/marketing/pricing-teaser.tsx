import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { SectionReveal } from "./section-reveal";

const TEASERS = [
  { plan: "Free", price: "$0", note: "Up to 5 members" },
  { plan: "Pro", price: "$9", note: "per member / month" },
  { plan: "Business", price: "$19", note: "per member / month" },
  { plan: "Enterprise", price: "Contact", note: "Self-host & SSO" },
];

export function PricingTeaser() {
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
          {TEASERS.map((t) => (
            <SectionReveal key={t.plan}>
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
