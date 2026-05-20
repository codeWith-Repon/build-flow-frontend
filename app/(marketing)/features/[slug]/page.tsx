import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { PageHero } from "@/components/marketing/page-hero";
import { CtaBand } from "@/components/marketing/cta-band";
import { buildMetadata } from "@/lib/seo";

type Deep = {
  slug: string;
  title: string;
  subtitle: string;
  sections: Array<{ heading: string; body: string }>;
};

const DEEP: Record<string, Deep> = {
  workspaces: {
    slug: "workspaces",
    title: "Workspaces",
    subtitle:
      "Tenant-isolated homes for your team's work. One per company, one billing surface, one audit log.",
    sections: [
      {
        heading: "What a workspace contains",
        body: "Members and their roles, every project, every task, every label, every API key, every webhook, every audit entry. Nothing leaks across workspace boundaries — not even at the database level.",
      },
      {
        heading: "Setup in 10 seconds",
        body: "Pick a name, choose a slug, and you're in. Invite your team via email. The free plan supports up to 5 members and one workspace per account; paid plans support unlimited workspaces.",
      },
      {
        heading: "Migration friendly",
        body: "Importers for Jira, Linear, and Asana CSV. Export your workspace in one click — JSON or CSV — anytime, on any plan. No lock-in.",
      },
    ],
  },
  sprints: {
    slug: "sprints",
    title: "Sprints & velocity",
    subtitle:
      "Plan in sprints, track burndown live, learn from every cycle.",
    sections: [
      {
        heading: "Plan in sprints",
        body: "Drag tasks into the active sprint. Estimate in points or hours — your choice. Reorder freely. The burndown updates immediately and is shared with the whole team.",
      },
      {
        heading: "Velocity that means something",
        body: "Velocity is computed from completed work across past cycles, weighted by recency. We don't pretend a one-off spike makes you faster than you are.",
      },
      {
        heading: "Cycle retros, built in",
        body: "When a sprint closes, a retro template is auto-created with carry-overs flagged. Comment, vote on actions, and link them back to next-sprint tasks — without leaving BuildFlow.",
      },
    ],
  },
  "ai-insights": {
    slug: "ai-insights",
    title: "AI insights",
    subtitle:
      "Local-first AI: sprint risk, blockers, and summaries — never trained on your data.",
    sections: [
      {
        heading: "Bring your own model",
        body: "Default: Ollama running Llama 3 or Mistral on your hardware. Cloud option: Groq's free tier. Self-hosters can point at any OpenAI-compatible endpoint.",
      },
      {
        heading: "What it does",
        body: "Detects sprint risk based on idle high-priority tasks. Surfaces blockers by analyzing comment activity. Generates standup and weekly summaries you can copy into Slack.",
      },
      {
        heading: "What it doesn't do",
        body: "It does not train on your data. It does not auto-message your team. It does not make decisions for you. It surfaces signal; you decide.",
      },
    ],
  },
};

export async function generateMetadata(
  props: PageProps<"/features/[slug]">
): Promise<Metadata> {
  const { slug } = await props.params;
  const data = DEEP[slug];
  if (!data) return buildMetadata({ title: "Feature", path: `/features/${slug}` });
  return buildMetadata({
    title: data.title,
    description: data.subtitle,
    path: `/features/${slug}`,
  });
}

export function generateStaticParams() {
  return Object.keys(DEEP).map((slug) => ({ slug }));
}

export default async function FeatureDeepDive(
  props: PageProps<"/features/[slug]">
) {
  const { slug } = await props.params;
  const data = DEEP[slug];
  if (!data) notFound();

  return (
    <>
      <PageHero
        eyebrow="Features"
        title={data.title}
        subtitle={data.subtitle}
      >
        <Link
          href="/features"
          className="text-sm text-muted hover:text-text underline-offset-4 hover:underline"
        >
          ← All features
        </Link>
      </PageHero>

      <div className="container-wide py-16 lg:py-24">
        <div className="prose prose-lg max-w-3xl mx-auto">
          {data.sections.map((s) => (
            <section key={s.heading} className="not-first:mt-12">
              <h2 className="text-h3">{s.heading}</h2>
              <p className="mt-4 text-[16px] leading-relaxed text-muted">
                {s.body}
              </p>
            </section>
          ))}
        </div>
      </div>

      <CtaBand />
    </>
  );
}
