import { Button } from "@/components/ui/button";
import { appHref } from "@/lib/site";

export function CtaBand({
  title = "Your team is ready to flow.",
  primary = { label: "Start free", href: appHref("/register") },
  secondary = { label: "Explore features", href: "/features" },
}: {
  title?: string;
  primary?: { label: string; href: string };
  secondary?: { label: string; href: string };
}) {
  return (
    <section
      aria-label="Call to action"
      className="py-24 lg:py-32"
    >
      <div className="container-wide">
        <div className="relative overflow-hidden rounded-[24px] p-10 lg:p-16 text-white">
          <div className="absolute inset-0 -z-10 bg-[linear-gradient(135deg,_#4F46E5_0%,_#06B6D4_100%)]" />
          <div
            aria-hidden
            className="absolute inset-0 -z-10 opacity-30 mix-blend-overlay bg-[radial-gradient(circle_at_30%_20%,_white_0%,_transparent_50%)]"
          />
          <div className="max-w-2xl">
            <h2 className="text-h2 text-white">{title}</h2>
            <p className="mt-3 text-white/85 text-lg">
              Free forever for up to 5 members. Self-hostable. No credit card.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <Button
                asChild
                size="lg"
                className="bg-white text-primary hover:bg-white/90 hover:text-primary-hover shadow-sm"
              >
                <a href={primary.href}>{primary.label}</a>
              </Button>
              <Button
                asChild
                size="lg"
                variant="ghost"
                className="text-white hover:bg-white/10"
              >
                <a href={secondary.href}>{secondary.label}</a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
