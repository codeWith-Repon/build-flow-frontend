import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { PageHero } from "@/components/marketing/page-hero";
import { Badge } from "@/components/ui/badge";
import { RenderBlocks, formatDate } from "@/components/marketing/content-blocks";
import { CtaBand } from "@/components/marketing/cta-band";
import { BLOG_POSTS, getPost, listPosts } from "@/content/blog";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata(
  props: PageProps<"/blog/[slug]">
): Promise<Metadata> {
  const { slug } = await props.params;
  const post = getPost(slug);
  if (!post) return buildMetadata({ title: "Post not found", path: `/blog/${slug}` });
  return buildMetadata({
    title: post.title,
    description: post.summary,
    path: `/blog/${post.slug}`,
  });
}

export default async function BlogPost(props: PageProps<"/blog/[slug]">) {
  const { slug } = await props.params;
  const post = getPost(slug);
  if (!post) notFound();

  const others = listPosts().filter((p) => p.slug !== slug).slice(0, 3);

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    datePublished: post.date,
    author: { "@type": "Person", name: post.author.name },
    publisher: { "@type": "Organization", name: siteConfig.name },
    description: post.summary,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <PageHero
        eyebrow={`Blog · ${formatDate(post.date)}`}
        title={post.title}
        subtitle={post.summary}
      >
        <div className="flex items-center gap-3 flex-wrap">
          {post.tags.map((t) => (
            <Badge key={t} variant="muted" className="capitalize">
              {t}
            </Badge>
          ))}
          <span className="text-xs text-muted">
            {post.readingMinutes} min read
          </span>
        </div>
      </PageHero>

      <article className="container-wide pb-24">
        <div className="max-w-2xl mx-auto">
          <div className="flex items-center gap-3 py-6 border-y border-border">
            <span
              className={`inline-flex h-9 w-9 items-center justify-center rounded-full text-white text-sm font-semibold ${post.author.tone}`}
              aria-hidden
            >
              {post.author.initials}
            </span>
            <div>
              <p className="text-sm font-medium text-text leading-none">
                {post.author.name}
              </p>
              <p className="text-xs text-muted mt-1">{post.author.role}</p>
            </div>
          </div>
          <div className="pt-10">
            <RenderBlocks blocks={post.body} />
          </div>
        </div>

        {others.length > 0 && (
          <section className="mt-24 border-t border-border pt-12">
            <h2 className="text-h3">Keep reading</h2>
            <div className="mt-6 grid md:grid-cols-3 gap-6">
              {others.map((p) => (
                <Link
                  key={p.slug}
                  href={`/blog/${p.slug}`}
                  className="block group p-5 rounded-[var(--radius-card)] border border-border bg-surface hover:shadow-md transition-shadow"
                >
                  <span className="text-xs text-muted">
                    {formatDate(p.date)}
                  </span>
                  <p className="mt-2 text-[15px] font-semibold text-text group-hover:text-primary transition-colors">
                    {p.title}
                  </p>
                </Link>
              ))}
            </div>
          </section>
        )}
      </article>

      <CtaBand />
    </>
  );
}
