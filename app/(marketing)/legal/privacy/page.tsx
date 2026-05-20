import type { Metadata } from "next";
import { PageHero } from "@/components/marketing/page-hero";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Privacy policy",
  description: "How BuildFlow collects, uses, and protects your data.",
  path: "/legal/privacy",
});

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy policy"
        subtitle="Effective 2026-05-20. Plain-English summary at the top; full clauses below."
      />

      <article className="container-wide pb-24 lg:pb-32 max-w-3xl">
        <section className="rounded-[var(--radius-card)] border border-border bg-surface p-6">
          <h2 className="text-h4">Summary in 60 seconds</h2>
          <ul className="mt-3 list-disc pl-5 space-y-2 text-[15px] leading-relaxed text-text/90 marker:text-muted">
            <li>We store the minimum data needed to run your workspace.</li>
            <li>We do not sell, rent, or share customer data with third parties.</li>
            <li>We do not train AI models on customer data.</li>
            <li>You can export your data in JSON or CSV at any time.</li>
            <li>GDPR delete is a one-click action.</li>
          </ul>
        </section>

        <div className="prose prose-lg mt-10 space-y-8 text-[16px] leading-[1.75] text-text/90">
          <section>
            <h2 className="text-h3">1. What we collect</h2>
            <p className="mt-3">
              Account data (name, email), workspace and project data you create,
              audit-log events, billing data via our payment processor, and
              standard server logs (IP, user agent, timestamps) for security.
            </p>
          </section>
          <section>
            <h2 className="text-h3">2. How we use it</h2>
            <p className="mt-3">
              Only to operate BuildFlow: authentication, billing, sending
              transactional emails, security monitoring, and providing the
              features you signed up for.
            </p>
          </section>
          <section>
            <h2 className="text-h3">3. Sub-processors</h2>
            <p className="mt-3">
              We rely on a small set of providers (hosting, email, payments).
              The full list is published in our security center and updated
              whenever it changes.
            </p>
          </section>
          <section>
            <h2 className="text-h3">4. Your rights</h2>
            <p className="mt-3">
              You can access, export, correct, or delete your data at any time
              from the dashboard. GDPR and CCPA requests are honored within 30
              days; most are handled in minutes via the self-service tools.
            </p>
          </section>
          <section>
            <h2 className="text-h3">5. Contact</h2>
            <p className="mt-3">
              Privacy questions go to{" "}
              <a className="text-primary hover:underline" href="mailto:privacy@buildflow.io">
                privacy@buildflow.io
              </a>
              .
            </p>
          </section>

          <p className="text-xs text-muted">
            This is a template policy. Replace with your own legal text before
            launch — your lawyer will know what to do.
          </p>
        </div>
      </article>
    </>
  );
}
