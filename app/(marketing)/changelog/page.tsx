import type { Metadata } from "next";
import { PageHero } from "@/components/marketing/page-hero";
import { Badge, type BadgeProps } from "@/components/ui/badge";
import { RenderBlocks, formatDate } from "@/components/marketing/content-blocks";
import { listChangelog, type ChangelogTag } from "@/content/changelog";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Changelog",
  description: "What's new in BuildFlow. Weekly releases, plainly noted.",
  path: "/changelog",
});

const TAG_VARIANT: Record<ChangelogTag, BadgeProps["variant"]> = {
  feature: "primary",
  fix: "muted",
  improvement: "success",
  security: "warning",
};

export default function ChangelogPage() {
  const entries = listChangelog();
  return (
    <>
      <PageHero
        eyebrow="Changelog"
        title="What we shipped."
        subtitle="Weekly releases, plainly noted. Atom feed coming soon."
      />

      <section className="container-wide pb-24 lg:pb-32 max-w-3xl mx-auto">
        <ol className="relative border-l border-border ml-3 space-y-16">
          {entries.map((entry) => (
            <li key={entry.slug} className="pl-8 relative">
              <span
                className="absolute -left-[7px] top-1.5 h-3 w-3 rounded-full bg-primary ring-4 ring-bg"
                aria-hidden
              />
              <div className="text-xs text-muted">{formatDate(entry.date)}</div>
              <h2 className="mt-2 text-h3" id={entry.slug}>
                {entry.title}
              </h2>
              <div className="mt-3 flex items-center gap-2 flex-wrap">
                {entry.tags.map((t) => (
                  <Badge key={t} variant={TAG_VARIANT[t]} className="capitalize">
                    {t}
                  </Badge>
                ))}
              </div>
              <div className="mt-5">
                <RenderBlocks blocks={entry.body} />
              </div>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
