import type { Metadata } from "next";
import { PageHero } from "@/components/marketing/page-hero";
import { CtaBand } from "@/components/marketing/cta-band";
import { Card, CardContent } from "@/components/ui/card";
import { GithubIcon } from "@/components/marketing/social-icons";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "About",
  description:
    "BuildFlow is built to fix the way teams build everything else: calm, open-source, audit-grade, owned by the people who use it.",
  path: "/about",
});

const VALUES = [
  {
    title: "Calm by default",
    body: "Notifications opt-in, surfaces quiet, type crisp. Software should respect attention.",
  },
  {
    title: "Free and open foundations",
    body: "Built on open-source. No paid SDKs you can't replace. Self-hostable for teams that want it.",
  },
  {
    title: "Speed is a feature",
    body: "Every page under 200ms perceived. Every click instant. No 'Loading…' if we can avoid it.",
  },
  {
    title: "Honest pricing",
    body: "No seat traps, no surprise overage bills, no 'Contact sales' for basic features.",
  },
  {
    title: "Privacy-first",
    body: "Your data is yours. Encrypted in transit, audited at rest, exportable in one click. No training on customer data.",
  },
  {
    title: "Ship like you mean it",
    body: "We release weekly. We use BuildFlow to build BuildFlow.",
  },
];

const TEAM = [
  { name: "Repon Mia", role: "Founder & Engineering", initials: "RM", tone: "bg-indigo-500" },
  { name: "Sara Jin", role: "Design & Frontend", initials: "SJ", tone: "bg-cyan-500" },
  { name: "Dev Mehta", role: "Backend & Infra", initials: "DM", tone: "bg-emerald-500" },
  { name: "Lena Park", role: "Product & Research", initials: "LP", tone: "bg-amber-500" },
  { name: "Alex Pham", role: "DevRel & Community", initials: "AP", tone: "bg-rose-500" },
] as const;

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="We build BuildFlow to fix the way teams build everything else."
        subtitle="Calm software is loud results. Open source is leverage. Privacy is non-negotiable."
      />

      <section
        aria-labelledby="mission-h2"
        className="py-16 lg:py-24 border-t border-border"
      >
        <div className="container-wide grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <p className="eyebrow">Mission</p>
            <h2 id="mission-h2" className="text-h3 mt-3">
              Give every team a calm, focused place to do their best work.
            </h2>
          </div>
          <div className="lg:col-span-8 text-[16px] leading-relaxed text-muted space-y-4">
            <p>
              We believe work software should disappear into the background and
              let people think.
            </p>
            <p>
              BuildFlow replaces meetings, status reports, and tool sprawl with
              one quiet, fast workspace where progress is obvious and the next
              step is always one click away.
            </p>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="vision-h2"
        className="py-16 lg:py-24 border-t border-border"
      >
        <div className="container-wide grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <p className="eyebrow">Vision</p>
            <h2 id="vision-h2" className="text-h3 mt-3">
              A world where every team ships more by managing less.
            </h2>
          </div>
          <div className="lg:col-span-8 text-[16px] leading-relaxed text-muted">
            <p>
              By 2030, BuildFlow will be the default home for modern product,
              ops, and creative teams who care about flow over busyness — open,
              extensible, and owned by the people who use it.
            </p>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="values-h2"
        className="py-16 lg:py-24 border-t border-border"
      >
        <div className="container-wide">
          <div className="max-w-2xl mb-12">
            <p className="eyebrow">What we believe</p>
            <h2 id="values-h2" className="text-h2 mt-3">
              Six values, written down so we don't forget.
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {VALUES.map((v, i) => (
              <Card key={v.title}>
                <CardContent className="p-6">
                  <p className="text-xs font-mono text-muted">
                    0{i + 1}
                  </p>
                  <h3 className="text-h4 mt-2">{v.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted">
                    {v.body}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section
        aria-labelledby="manifesto-h2"
        className="py-16 lg:py-24 border-t border-border"
      >
        <div className="container-wide max-w-3xl">
          <p className="eyebrow">Manifesto</p>
          <h2 id="manifesto-h2" className="text-h2 mt-3">
            How we work.
          </h2>
          <blockquote className="mt-8 border-l-2 border-primary pl-6 space-y-3 text-[17px] leading-relaxed text-text">
            <p>We default to writing instead of meeting.</p>
            <p>We measure shipped, not started.</p>
            <p>We treat the audit log as a feature, not a chore.</p>
            <p>We open-source the core. We pay for our own tools.</p>
            <p>We use BuildFlow to build BuildFlow.</p>
          </blockquote>
        </div>
      </section>

      <section
        aria-labelledby="team-h2"
        className="py-16 lg:py-24 border-t border-border"
      >
        <div className="container-wide">
          <div className="max-w-2xl mb-12">
            <p className="eyebrow">Team</p>
            <h2 id="team-h2" className="text-h2 mt-3">
              Small, senior, distributed.
            </h2>
          </div>
          {/* TODO: replace placeholder names/roles when we publish a real team page */}
          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5">
            {TEAM.map((m) => (
              <div
                key={m.name}
                className="rounded-[var(--radius-card)] border border-border bg-surface p-5 text-center"
              >
                <span
                  className={`inline-flex h-14 w-14 items-center justify-center rounded-full text-white text-base font-semibold mx-auto ${m.tone}`}
                  aria-hidden
                >
                  {m.initials}
                </span>
                <p className="mt-3 text-sm font-medium text-text">{m.name}</p>
                <p className="text-xs text-muted mt-0.5">{m.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 border-t border-border">
        <div className="container-wide">
          <div className="rounded-[var(--radius-card)] border border-border bg-surface p-8 lg:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="max-w-xl">
              <p className="eyebrow">Open source</p>
              <h3 className="text-h3 mt-3">
                Read the code. Open an issue. Ship a PR.
              </h3>
              <p className="mt-3 text-muted">
                The BuildFlow core is MIT-licensed. We develop in the open and
                accept community PRs.
              </p>
            </div>
            <a
              href={siteConfig.social.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-[var(--radius-control)] border border-border bg-bg px-4 py-2 text-sm font-medium text-text hover:bg-surface-2"
            >
              <GithubIcon className="h-4 w-4" aria-hidden />
              github.com/buildflow
            </a>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
