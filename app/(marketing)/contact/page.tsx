import type { Metadata } from "next";
import { PageHero } from "@/components/marketing/page-hero";
import { ContactForm } from "@/components/marketing/contact-form";
import { GithubIcon } from "@/components/marketing/social-icons";
import { MessageCircle, Mail } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";
import type { ContactPayload } from "@/lib/api";

export const metadata: Metadata = buildMetadata({
  title: "Contact",
  description:
    "Talk to the BuildFlow team about sales, support, or press. We answer within one business day.",
  path: "/contact",
});

export default async function ContactPage(
  props: PageProps<"/contact">
) {
  const search = await props.searchParams;
  const intentParam = Array.isArray(search.intent)
    ? search.intent[0]
    : search.intent;
  const allowed: ContactPayload["intent"][] = [
    "sales",
    "support",
    "press",
    "other",
  ];
  const defaultIntent = allowed.includes(intentParam as ContactPayload["intent"])
    ? (intentParam as ContactPayload["intent"])
    : undefined;

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Talk to a human."
        subtitle="Sales, support, or press — we answer all of them within one business day."
      />

      <section className="container-wide py-16 lg:py-24">
        <div className="grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7">
            <ContactForm defaultIntent={defaultIntent} />
          </div>
          <aside className="lg:col-span-5 space-y-4">
            <div className="rounded-[var(--radius-card)] border border-border bg-surface p-6">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Mail className="h-4 w-4" aria-hidden />
                </span>
                <h3 className="text-h4">Email us</h3>
              </div>
              <p className="mt-3 text-sm text-muted">
                Prefer email? We read every message.
              </p>
              <a
                href={`mailto:${siteConfig.email.contact}`}
                className="mt-3 inline-flex text-sm font-medium text-primary hover:underline underline-offset-4"
              >
                {siteConfig.email.contact}
              </a>
            </div>

            <div className="rounded-[var(--radius-card)] border border-border bg-surface p-6">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <GithubIcon className="h-4 w-4" aria-hidden />
                </span>
                <h3 className="text-h4">GitHub</h3>
              </div>
              <p className="mt-3 text-sm text-muted">
                Bugs, feature requests, and PRs welcome.
              </p>
              <a
                href={siteConfig.social.github}
                target="_blank"
                rel="noreferrer"
                className="mt-3 inline-flex text-sm font-medium text-primary hover:underline underline-offset-4"
              >
                github.com/buildflow
              </a>
            </div>

            <div className="rounded-[var(--radius-card)] border border-border bg-surface p-6">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <MessageCircle className="h-4 w-4" aria-hidden />
                </span>
                <h3 className="text-h4">Community</h3>
              </div>
              <p className="mt-3 text-sm text-muted">
                Hang out with other BuildFlow users.
              </p>
              <a
                href={siteConfig.social.github + "/discussions"}
                target="_blank"
                rel="noreferrer"
                className="mt-3 inline-flex text-sm font-medium text-primary hover:underline underline-offset-4"
              >
                Join the discussions →
              </a>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
