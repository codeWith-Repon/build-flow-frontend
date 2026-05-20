import Link from "next/link";
import { Logo } from "./logo";
import { GithubIcon, LinkedInIcon, XIcon } from "./social-icons";
import { NewsletterForm } from "./newsletter-form";
import { Separator } from "@/components/ui/separator";
import { siteConfig } from "@/lib/site";

const COLS: Array<{
  title: string;
  links: Array<{ href: string; label: string; external?: boolean }>;
}> = [
  {
    title: "Product",
    links: [
      { href: "/features", label: "Features" },
      { href: "/pricing", label: "Pricing" },
      { href: "/changelog", label: "Changelog" },
      { href: "/customers", label: "Customers" },
      { href: "/security", label: "Security" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/about", label: "About" },
      { href: "/blog", label: "Blog" },
      { href: "/contact", label: "Contact" },
    ],
  },
  {
    title: "Resources",
    links: [
      { href: "/docs", label: "Docs" },
      { href: siteConfig.social.github, label: "GitHub", external: true },
      { href: "/changelog", label: "Release notes" },
    ],
  },
  {
    title: "Legal",
    links: [
      { href: "/legal/privacy", label: "Privacy" },
      { href: "/legal/terms", label: "Terms" },
      { href: "/security", label: "Security" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface-2/40 mt-24">
      <div className="container-wide py-16">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4 lg:col-span-5">
            <Logo />
            <p className="mt-4 text-sm text-muted max-w-sm">
              The calm project workspace for modern teams. Open-source at the
              core, audit-grade by default.
            </p>

            <div className="mt-6 max-w-sm">
              <p className="text-xs font-medium text-muted mb-2">
                Get product updates. No spam.
              </p>
              <NewsletterForm />
            </div>
          </div>

          <div className="md:col-span-8 lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-8">
            {COLS.map((col) => (
              <div key={col.title}>
                <h3 className="text-sm font-semibold text-text">
                  {col.title}
                </h3>
                <ul className="mt-3 space-y-2">
                  {col.links.map((l) => (
                    <li key={l.href + l.label}>
                      {l.external ? (
                        <a
                          href={l.href}
                          target="_blank"
                          rel="noreferrer"
                          className="text-sm text-muted hover:text-text transition-colors"
                        >
                          {l.label}
                        </a>
                      ) : (
                        <Link
                          href={l.href}
                          className="text-sm text-muted hover:text-text transition-colors"
                        >
                          {l.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <Separator className="my-8" />

        <div className="flex flex-col-reverse md:flex-row items-start md:items-center justify-between gap-4">
          <p className="text-xs text-muted">
            © {new Date().getFullYear()} BuildFlow. Open source, calmly built.
          </p>
          <div className="flex items-center gap-2">
            <a
              href={siteConfig.social.github}
              aria-label="GitHub"
              target="_blank"
              rel="noreferrer"
              className="p-2 rounded-md text-muted hover:text-text hover:bg-surface-2"
            >
              <GithubIcon className="h-4 w-4" aria-hidden />
            </a>
            <a
              href={siteConfig.social.x}
              aria-label="X / Twitter"
              target="_blank"
              rel="noreferrer"
              className="p-2 rounded-md text-muted hover:text-text hover:bg-surface-2"
            >
              <XIcon className="h-4 w-4" aria-hidden />
            </a>
            <a
              href={siteConfig.social.linkedin}
              aria-label="LinkedIn"
              target="_blank"
              rel="noreferrer"
              className="p-2 rounded-md text-muted hover:text-text hover:bg-surface-2"
            >
              <LinkedInIcon className="h-4 w-4" aria-hidden />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
