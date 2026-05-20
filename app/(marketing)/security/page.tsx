import type { Metadata } from "next";
import {
  KeyRound,
  Database,
  Lock,
  History,
  Undo2,
  Gauge,
  ShieldAlert,
  type LucideIcon,
} from "lucide-react";
import { PageHero } from "@/components/marketing/page-hero";
import { CtaBand } from "@/components/marketing/cta-band";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Security",
  description:
    "Our security posture: JWT refresh-rotation, append-only audit log, encrypted storage, rate limits, and a security@ inbox for responsible disclosure.",
  path: "/security",
});

type Section = { icon: LucideIcon; title: string; body: string };

const SECTIONS: Section[] = [
  {
    icon: KeyRound,
    title: "Authentication",
    body: "Short-lived JWT access tokens with refresh-rotation. Bcrypt with timing-safe compare for password hashing. CSRF tokens on every cookie-bearing endpoint. Sessions are revocable from the dashboard.",
  },
  {
    icon: Database,
    title: "Data at rest",
    body: "Postgres on encrypted disks. Per-row tenant scoping enforced at the application layer; row-level security policies enforced at the database layer for defense in depth.",
  },
  {
    icon: Lock,
    title: "Data in transit",
    body: "TLS 1.3 everywhere. HSTS preloaded. Strict CSP. Cookies are httpOnly, Secure, SameSite=Lax. No mixed content; no third-party scripts on the marketing site.",
  },
  {
    icon: History,
    title: "Audit log",
    body: "Every mutation — creates, edits, deletes, role changes, invitations, API key issuance — is written to an append-only log. Searchable, filterable, and exportable. Retention is configurable per workspace.",
  },
  {
    icon: Undo2,
    title: "Soft-delete & restore",
    body: "Default delete is soft. Restore is one click, until the configured retention window elapses. Hard-deletes are explicit, audited, and never silent.",
  },
  {
    icon: Gauge,
    title: "Rate limiting",
    body: "Per-IP and per-key rate limits on every public endpoint. Bucket-based with burst tolerance. 429 responses include a Retry-After header; abusive callers are auto-cooled.",
  },
  {
    icon: ShieldAlert,
    title: "Reporting a vulnerability",
    body: `Email ${siteConfig.email.security} with details and a reproduction. We acknowledge within 24 hours, fix within 30 days for high-severity issues, and credit reporters who request it.`,
  },
];

export default function SecurityPage() {
  return (
    <>
      <PageHero
        eyebrow="Security"
        title="Security posture, in plain English."
        subtitle="What we do, what we don't, and how to reach us when something matters."
      />

      <div className="container-wide py-16 lg:py-24 max-w-4xl">
        <div className="space-y-12">
          {SECTIONS.map((s) => (
            <section
              key={s.title}
              aria-labelledby={`sec-${s.title}`}
              className="flex gap-5"
            >
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary border border-primary/15 shrink-0">
                <s.icon className="h-5 w-5" aria-hidden />
              </span>
              <div>
                <h2 id={`sec-${s.title}`} className="text-h4">
                  {s.title}
                </h2>
                <p className="mt-2 text-[16px] leading-relaxed text-muted">
                  {s.body}
                </p>
              </div>
            </section>
          ))}
        </div>
      </div>

      <CtaBand
        title="Questions? We answer security emails first."
        primary={{
          label: "Email security@",
          href: `mailto:${siteConfig.email.security}`,
        }}
        secondary={{ label: "Contact us", href: "/contact" }}
      />
    </>
  );
}
