import { SectionReveal } from "./section-reveal";

const STATS = [
  { value: "17", label: "backend modules shipped" },
  { value: "<200ms", label: "median API response" },
  { value: "100%", label: "open-source core" },
  { value: "0", label: "data shared with third parties" },
];

export function StatsBand() {
  return (
    <section
      aria-label="By the numbers"
      className="py-20 border-y border-border bg-surface-2/40"
    >
      <SectionReveal className="container-wide grid grid-cols-2 lg:grid-cols-4 gap-y-10 gap-x-6">
        {STATS.map((s) => (
          <div key={s.label} className="flex flex-col">
            <span className="text-[clamp(2.5rem,4vw,3.5rem)] leading-none font-bold tracking-[-0.03em] text-brand-gradient">
              {s.value}
            </span>
            <span className="mt-2 text-sm text-muted max-w-[14ch]">
              {s.label}
            </span>
          </div>
        ))}
      </SectionReveal>
    </section>
  );
}
