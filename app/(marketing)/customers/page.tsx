import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { PageHero } from "@/components/marketing/page-hero";
import { CtaBand } from "@/components/marketing/cta-band";
import { Card, CardContent } from "@/components/ui/card";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Customers",
  description:
    "Teams from product to ops use BuildFlow to ship more while managing less.",
  path: "/customers",
});

const CUSTOMERS = [
  {
    name: "Northwind",
    role: "B2B logistics platform",
    quote:
      "We replaced Jira, a status doc, and a standup tool with BuildFlow in a week. Engineering moved from monthly to weekly releases.",
    metric: "+18% velocity",
    initials: "N",
    tone: "from-indigo-500 to-cyan-500",
  },
  {
    name: "Helix",
    role: "Healthtech compliance",
    quote:
      "Audit-grade history out of the box meant our SOC2 audit went from quarters to weeks. The reviewers asked us where we'd been hiding.",
    metric: "90% faster SOC2 prep",
    initials: "H",
    tone: "from-emerald-500 to-cyan-500",
  },
  {
    name: "Cobalt",
    role: "Open-source dev tools",
    quote:
      "AI insights surface blockers before our PM does. Our retros are now data-backed, not vibes-backed.",
    metric: "2× fewer carry-overs",
    initials: "C",
    tone: "from-amber-500 to-rose-500",
  },
];

const LOGO_NAMES = ["Acme", "Northwind", "Helix", "Lumen", "Cobalt", "Quanta", "Atlas", "Vega"];

export default function CustomersPage() {
  return (
    <>
      <PageHero
        eyebrow="Customers"
        title="Calm teams, shipping out loud."
        subtitle="From two-person open-source projects to compliance-heavy healthtech — BuildFlow shows up the same way."
      />

      <section className="container-wide pb-8">
        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-8 gap-6 items-center justify-items-center opacity-70">
          {LOGO_NAMES.map((name) => (
            <span
              key={name}
              className="text-sm font-semibold text-muted tracking-tight"
            >
              {name}
            </span>
          ))}
        </div>
      </section>

      <section
        aria-label="Case studies"
        className="container-wide py-16 lg:py-24"
      >
        <div className="grid md:grid-cols-3 gap-6">
          {CUSTOMERS.map((c) => (
            <Card key={c.name} className="h-full overflow-hidden">
              <div className={`h-2 w-full bg-gradient-to-r ${c.tone}`} aria-hidden />
              <CardContent className="p-6 flex flex-col h-full">
                <div className="flex items-center gap-3">
                  <span
                    className={`inline-flex h-10 w-10 items-center justify-center rounded-lg text-white text-lg font-bold bg-gradient-to-br ${c.tone}`}
                    aria-hidden
                  >
                    {c.initials}
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-text leading-none">
                      {c.name}
                    </p>
                    <p className="text-xs text-muted mt-1">{c.role}</p>
                  </div>
                </div>
                <blockquote className="mt-5 text-[15px] leading-relaxed italic text-text">
                  “{c.quote}”
                </blockquote>
                <div className="mt-auto pt-5 border-t border-border flex items-center justify-between">
                  <span className="inline-flex items-center text-xs font-medium text-success bg-success/10 border border-success/20 px-2 py-0.5 rounded-full">
                    {c.metric}
                  </span>
                  <Link
                    href="#"
                    aria-disabled
                    className="text-xs font-medium text-muted inline-flex items-center gap-1"
                  >
                    Read story <ArrowRight className="h-3 w-3" aria-hidden />
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <CtaBand
        title="Be the next quiet success story."
        primary={{ label: "Start free", href: "/pricing" }}
        secondary={{ label: "Talk to us", href: "/contact" }}
      />
    </>
  );
}
