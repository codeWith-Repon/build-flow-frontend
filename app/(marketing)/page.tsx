import type { Metadata } from "next";
import { Hero } from "@/components/marketing/hero";
import { LogoStrip } from "@/components/marketing/logo-strip";
import { FeatureGrid } from "@/components/marketing/feature-grid";
import { ProductPreview } from "@/components/marketing/product-preview";
import { HowItWorks } from "@/components/marketing/how-it-works";
import { DeepDive } from "@/components/marketing/deep-dive";
import { StatsBand } from "@/components/marketing/stats-band";
import { Testimonials } from "@/components/marketing/testimonials";
import { PricingTeaser } from "@/components/marketing/pricing-teaser";
import { FAQ } from "@/components/marketing/faq";
import { CtaBand } from "@/components/marketing/cta-band";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";
import { getPlans } from "@/lib/api";

export const metadata: Metadata = buildMetadata({ path: "/" });

export default async function LandingPage() {
  const plans = await getPlans();
  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
    sameAs: [
      siteConfig.social.github,
      siteConfig.social.x,
      siteConfig.social.linkedin,
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
      />
      <Hero />
      <LogoStrip />
      <FeatureGrid />
      <ProductPreview />
      <HowItWorks />
      <DeepDive />
      <StatsBand />
      <Testimonials />
      <PricingTeaser plans={plans} />
      <FAQ />
      <CtaBand />
    </>
  );
}
