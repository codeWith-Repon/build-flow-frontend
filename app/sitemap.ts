import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site";
import { BLOG_POSTS } from "@/content/blog";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url.replace(/\/$/, "");
  const now = new Date();

  const staticPaths = [
    "/",
    "/features",
    "/features/workspaces",
    "/features/sprints",
    "/features/ai-insights",
    "/pricing",
    "/about",
    "/customers",
    "/changelog",
    "/blog",
    "/docs",
    "/security",
    "/contact",
    "/legal/privacy",
    "/legal/terms",
  ].map((p) => ({
    url: `${base}${p}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: p === "/" ? 1 : 0.7,
  }));

  const blogPaths = BLOG_POSTS.map((p) => ({
    url: `${base}/blog/${p.slug}`,
    lastModified: new Date(p.date),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...staticPaths, ...blogPaths];
}
