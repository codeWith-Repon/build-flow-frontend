import { cn } from "@/lib/cn";

export function PageHero({
  eyebrow,
  title,
  subtitle,
  children,
  className,
  align = "left",
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  children?: React.ReactNode;
  className?: string;
  align?: "left" | "center";
}) {
  return (
    <section
      aria-labelledby="page-hero-h1"
      className={cn(
        "relative pt-16 lg:pt-24 pb-12 lg:pb-16 overflow-hidden",
        className
      )}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-50 bg-grid-soft [mask-image:radial-gradient(ellipse_at_top,black_20%,transparent_70%)]"
      />
      <div
        className={cn(
          "container-wide",
          align === "center" && "text-center max-w-3xl mx-auto"
        )}
      >
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1
          id="page-hero-h1"
          className={cn(
            "text-h1 mt-3 text-balance",
            align === "center" && "mx-auto"
          )}
        >
          {title}
        </h1>
        {subtitle && (
          <p
            className={cn(
              "mt-5 text-lg leading-relaxed text-muted max-w-2xl",
              align === "center" && "mx-auto"
            )}
          >
            {subtitle}
          </p>
        )}
        {children && <div className="mt-8">{children}</div>}
      </div>
    </section>
  );
}
