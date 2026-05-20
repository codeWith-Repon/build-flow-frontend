import { SectionReveal } from "./section-reveal";

// Plain SVG wordmarks. All fictional placeholders so we don't misuse real brands.
const LOGOS: Array<{ name: string; mark: React.ReactNode }> = [
  {
    name: "Acme",
    mark: (
      <svg viewBox="0 0 120 28" className="h-6">
        <text x="0" y="20" fontFamily="Inter, sans-serif" fontWeight="700" fontSize="20" fill="currentColor" letterSpacing="-0.02em">
          ACME
        </text>
        <rect x="60" y="6" width="6" height="16" fill="currentColor" opacity="0.6" />
      </svg>
    ),
  },
  {
    name: "Northwind",
    mark: (
      <svg viewBox="0 0 160 28" className="h-6">
        <path d="M2 22 L10 6 L18 22 L26 6" stroke="currentColor" strokeWidth="2.5" fill="none" />
        <text x="32" y="20" fontFamily="Inter, sans-serif" fontWeight="600" fontSize="16" fill="currentColor" letterSpacing="0">
          northwind
        </text>
      </svg>
    ),
  },
  {
    name: "Helix",
    mark: (
      <svg viewBox="0 0 130 28" className="h-6">
        <circle cx="12" cy="14" r="8" stroke="currentColor" strokeWidth="2.5" fill="none" />
        <text x="28" y="20" fontFamily="Inter, sans-serif" fontWeight="700" fontSize="18" fill="currentColor" letterSpacing="-0.02em">
          Helix
        </text>
      </svg>
    ),
  },
  {
    name: "Lumen",
    mark: (
      <svg viewBox="0 0 130 28" className="h-6">
        <path d="M4 4 L14 14 L4 24" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <text x="22" y="20" fontFamily="Inter, sans-serif" fontWeight="600" fontSize="18" fill="currentColor">
          Lumen
        </text>
      </svg>
    ),
  },
  {
    name: "Cobalt",
    mark: (
      <svg viewBox="0 0 140 28" className="h-6">
        <rect x="2" y="6" width="16" height="16" rx="4" stroke="currentColor" strokeWidth="2.5" fill="none" />
        <text x="24" y="20" fontFamily="Inter, sans-serif" fontWeight="700" fontSize="18" fill="currentColor" letterSpacing="-0.02em">
          Cobalt
        </text>
      </svg>
    ),
  },
  {
    name: "Quanta",
    mark: (
      <svg viewBox="0 0 140 28" className="h-6">
        <text x="0" y="20" fontFamily="Inter, sans-serif" fontWeight="800" fontSize="20" fill="currentColor" letterSpacing="-0.04em">
          QUANTA
        </text>
      </svg>
    ),
  },
];

export function LogoStrip() {
  return (
    <section
      aria-label="Trusted by"
      className="py-12 border-y border-border bg-surface-2/40"
    >
      <SectionReveal className="container-wide">
        <p className="text-center text-xs text-muted uppercase tracking-[0.12em] font-medium mb-6">
          Trusted by teams at
        </p>
        <div className="grid grid-cols-3 md:grid-cols-6 gap-x-8 gap-y-6 items-center justify-items-center text-muted">
          {LOGOS.map((logo) => (
            <div
              key={logo.name}
              aria-label={logo.name}
              className="opacity-70 hover:opacity-100 transition-opacity"
            >
              {logo.mark}
            </div>
          ))}
        </div>
      </SectionReveal>
    </section>
  );
}
