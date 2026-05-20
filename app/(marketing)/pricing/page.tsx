import type { Metadata } from "next";
import { PageHero } from "@/components/marketing/page-hero";
import { PricingCards } from "@/components/marketing/pricing/pricing-cards";
import { CompareTable } from "@/components/marketing/pricing/compare-table";
import { FAQ, type FaqItem } from "@/components/marketing/faq";
import { CtaBand } from "@/components/marketing/cta-band";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Pricing",
  description:
    "Honest pricing. No seat traps. No surprise overage bills. Free forever for up to 5 members. Self-hostable on every plan.",
  path: "/pricing",
});

const PRICING_FAQ: FaqItem[] = [
  {
    q: "What's your refund policy?",
    a: "30 days, no questions asked. Email contact@buildflow.io and we'll process it within one business day.",
  },
  {
    q: "Can I switch plans?",
    a: "Yes, at any time. Upgrades take effect immediately and are prorated. Downgrades take effect at the end of the current billing period.",
  },
  {
    q: "Can I self-host BuildFlow?",
    a: "Yes, on every plan, including Free. The backend is MIT-licensed and ships with a one-line Docker deploy. Self-hosters keep their own data and audit log.",
  },
  {
    q: "Do you offer student or non-profit discounts?",
    a: "Yes — 50% off Pro and Business for verified educational and non-profit organizations. Email contact@buildflow.io with proof to claim it.",
  },
  {
    q: "Is BuildFlow SOC2 / GDPR-ready?",
    a: "Audit log, encryption at rest, and exportable history are built in across every plan. SOC2 Type II audit is in progress; GDPR delete is a one-click action.",
  },
];

export default function PricingPage() {
  return (
    <>
      <PageHero
        eyebrow="Pricing"
        title="Honest pricing. No seat traps."
        subtitle="Free forever for small teams. Self-hostable on every plan. No 'Contact sales' for basic features."
        align="center"
      />
      <PricingCards />
      <CompareTable />
      <FAQ items={PRICING_FAQ} title="Pricing questions" eyebrow="FAQ" />
      <CtaBand />
    </>
  );
}
