import { SectionReveal } from "./section-reveal";
import { cn } from "@/lib/cn";

const STEPS = [
  {
    n: "01",
    title: "Create a workspace",
    body: "Spin one up in 10 seconds.",
  },
  {
    n: "02",
    title: "Invite your team",
    body: "Email invites with role-bound access.",
  },
  {
    n: "03",
    title: "Ship faster",
    body: "Sprints, AI insights, audit, done.",
  },
];

export function HowItWorks() {
  return (
    <section
      aria-labelledby="how-it-works-h2"
      className="py-24 lg:py-32 bg-surface-2/40 border-y border-border"
    >
      <div className="container-wide">
        <SectionReveal className="max-w-2xl mb-12">
          <p className="eyebrow">How it works</p>
          <h2 id="how-it-works-h2" className="text-h2 mt-3">
            Three steps. No detours.
          </h2>
        </SectionReveal>

        <div className="grid sm:grid-cols-3 gap-6 lg:gap-8">
          {STEPS.map((s, i) => (
            <SectionReveal key={s.n} delay={i * 0.06}>
              <div
                className={cn(
                  "rounded-[var(--radius-card)] border border-border bg-surface p-6 h-full"
                )}
              >
                <p className="text-primary font-semibold text-sm tracking-wide">
                  {s.n}
                </p>
                <h3 className="mt-3 text-h4">{s.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">
                  {s.body}
                </p>
              </div>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
