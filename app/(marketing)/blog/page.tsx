import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/marketing/page-hero";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { formatDate } from "@/components/marketing/content-blocks";
import { listPosts } from "@/content/blog";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Blog",
  description:
    "Engineering and design notes from the team building BuildFlow.",
  path: "/blog",
});

export default function BlogIndex() {
  const posts = listPosts();
  return (
    <>
      <PageHero
        eyebrow="Blog"
        title="Notes from the team."
        subtitle="Engineering trade-offs, design rules, and the occasional opinion."
      />
      <section className="container-wide pb-24 lg:pb-32">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group block focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring rounded-[var(--radius-card)]"
            >
              <Card className="h-full group-hover:shadow-md transition-shadow">
                <CardContent className="p-6 flex flex-col h-full">
                  <div className="flex items-center gap-2 flex-wrap">
                    {post.tags.slice(0, 2).map((t) => (
                      <Badge key={t} variant="muted" className="capitalize">
                        {t}
                      </Badge>
                    ))}
                    <span className="text-xs text-muted">
                      {formatDate(post.date)} · {post.readingMinutes} min read
                    </span>
                  </div>
                  <h2 className="mt-3 text-h4 group-hover:text-primary transition-colors">
                    {post.title}
                  </h2>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted line-clamp-3">
                    {post.summary}
                  </p>
                  <div className="mt-auto pt-5 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span
                        className={`inline-flex h-6 w-6 items-center justify-center rounded-full text-white text-[10px] font-semibold ${post.author.tone}`}
                        aria-hidden
                      >
                        {post.author.initials}
                      </span>
                      <span className="text-xs text-muted">
                        {post.author.name}
                      </span>
                    </div>
                    <span className="text-primary inline-flex items-center gap-1 text-xs font-medium">
                      Read <ArrowRight className="h-3 w-3" aria-hidden />
                    </span>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
