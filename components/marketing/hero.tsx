import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProductMock } from "./product-mock";
import { appHref } from "@/lib/site";

export function Hero() {
  return (
    <section
      aria-labelledby="hero-h1"
      className="relative overflow-hidden pt-16 lg:pt-24 pb-16 lg:pb-24"
    >
      {/* soft gradient backdrop */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute inset-0 bg-grid-soft opacity-40 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[1100px] h-[600px] rounded-full blur-3xl opacity-30 bg-[radial-gradient(circle_at_center,_var(--primary)_0%,_transparent_60%)]" />
      </div>

      <div className="container-wide grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        <div className="lg:col-span-6">
          <Link
            href="/features/ai-insights"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium text-text hover:bg-surface-2 transition-colors"
          >
            <span className="inline-flex h-1.5 w-1.5 rounded-full bg-primary" />
            <Sparkles className="h-3.5 w-3.5 text-primary" aria-hidden />
            New — AI insights are here
            <ArrowRight className="h-3 w-3" aria-hidden />
          </Link>

          <h1
            id="hero-h1"
            className="mt-6 text-h1 text-balance"
          >
            Ship work, <span className="text-brand-gradient">not status meetings.</span>
          </h1>

          <p className="mt-5 text-lg leading-relaxed text-muted max-w-xl">
            The calm project workspace for modern teams. Workspaces,
            sprints, AI insights, and audit-grade history — without the
            bloat of legacy tools.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <Button asChild size="lg">
              <a href={appHref("/register")}>Start free</a>
            </Button>
            <Button asChild variant="secondary" size="lg">
              <a href="#product-preview">See a live demo</a>
            </Button>
          </div>

          <p className="mt-4 text-xs text-muted">
            Free forever for up to 5 members · No credit card · Self-hostable
          </p>
        </div>

        <div className="lg:col-span-6">
          <div className="relative">
            <ProductMock floating />
            {/* soft glow */}
            <div
              aria-hidden
              className="pointer-events-none absolute -inset-4 -z-10 rounded-[20px] bg-[radial-gradient(circle_at_30%_20%,_color-mix(in_oklab,var(--primary)_30%,transparent),_transparent_70%)]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
