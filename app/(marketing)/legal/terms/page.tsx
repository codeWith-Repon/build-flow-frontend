import type { Metadata } from "next";
import { PageHero } from "@/components/marketing/page-hero";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Terms of service",
  description: "The terms that govern your use of BuildFlow.",
  path: "/legal/terms",
});

export default function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Terms of service"
        subtitle="Effective 2026-05-20. The agreement between you and BuildFlow."
      />

      <article className="container-wide pb-24 lg:pb-32 max-w-3xl">
        <div className="prose prose-lg space-y-8 text-[16px] leading-[1.75] text-text/90">
          <section>
            <h2 className="text-h3">1. Your account</h2>
            <p className="mt-3">
              You're responsible for your account credentials and for activity
              under your account. Don't share API keys with people who shouldn't
              have them.
            </p>
          </section>
          <section>
            <h2 className="text-h3">2. Acceptable use</h2>
            <p className="mt-3">
              No unlawful content, no abuse of the service or other users, no
              attempts to break security controls. Be a good citizen of the
              internet.
            </p>
          </section>
          <section>
            <h2 className="text-h3">3. Service availability</h2>
            <p className="mt-3">
              We aim for 99.9% uptime on paid plans. Free plan is best-effort.
              Status and incidents are public.
            </p>
          </section>
          <section>
            <h2 className="text-h3">4. Payment and refunds</h2>
            <p className="mt-3">
              Plans are billed monthly or annually. 30-day refund window, no
              questions asked. Downgrades take effect at the end of the period.
            </p>
          </section>
          <section>
            <h2 className="text-h3">5. Termination</h2>
            <p className="mt-3">
              You can cancel any time from the dashboard. We can suspend or
              terminate for violations of these terms, with notice when
              possible.
            </p>
          </section>
          <section>
            <h2 className="text-h3">6. Liability</h2>
            <p className="mt-3">
              BuildFlow is provided as-is. Our liability is limited to the
              amount you paid us in the preceding 12 months. Don't bet a
              spacecraft on it.
            </p>
          </section>
          <p className="text-xs text-muted">
            Template terms. Replace with the version your lawyer signs off on.
          </p>
        </div>
      </article>
    </>
  );
}
