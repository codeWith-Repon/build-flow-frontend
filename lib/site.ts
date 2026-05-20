export const siteConfig = {
  name: "BuildFlow",
  tagline: "Ship work, not status meetings.",
  description:
    "The calm project workspace for modern teams. Workspaces, sprints, AI insights, and audit-grade history — without the bloat of legacy tools.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  appUrl: process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3001",
  apiUrl: process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000/api/v1",
  email: {
    contact: "contact@buildflow.io",
    hello: "hello@buildflow.io",
    security: "security@buildflow.io",
  },
  social: {
    github: "https://github.com/buildflow/buildflow",
    x: "https://x.com/buildflow",
    linkedin: "https://www.linkedin.com/company/buildflow",
  },
} as const;

export function appHref(path: string = "/register", token?: string) {
  const base = siteConfig.appUrl.replace(/\/$/, "");
  const clean = path.startsWith("/") ? path : `/${path}`;
  const url = `${base}${clean}`;
  if (!token) return url;
  const sep = url.includes("?") ? "&" : "?";
  return `${url}${sep}token=${encodeURIComponent(token)}`;
}
