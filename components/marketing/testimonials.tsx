import { Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { SectionReveal } from "./section-reveal";

const TESTIMONIALS = [
  {
    quote:
      "We replaced three tools with BuildFlow in a week. The team is calmer. Velocity is up 18%.",
    name: "Lena Park",
    role: "Director of Engineering",
    company: "Northwind",
    initials: "LP",
    tone: "bg-indigo-500",
  },
  {
    quote:
      "Audit-grade history out of the box meant our SOC2 prep took weeks, not quarters.",
    name: "Mauricio Vega",
    role: "Head of Security",
    company: "Helix",
    initials: "MV",
    tone: "bg-cyan-500",
  },
  {
    quote:
      "Finally a project tool that doesn't fight me. AI insights catch blockers before I do.",
    name: "Priya Singh",
    role: "Staff PM",
    company: "Cobalt",
    initials: "PS",
    tone: "bg-emerald-500",
  },
];

export function Testimonials() {
  return (
    <section
      aria-labelledby="quotes-h2"
      className="py-24 lg:py-32"
    >
      <div className="container-wide">
        <SectionReveal className="max-w-2xl mb-12">
          <p className="eyebrow">Quotes from the field</p>
          <h2 id="quotes-h2" className="text-h2 mt-3">
            Calm teams. Faster cycles.
          </h2>
        </SectionReveal>

        <div className="grid md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <SectionReveal key={t.name} delay={i * 0.05}>
              <Card className="h-full">
                <CardContent className="p-6 flex flex-col h-full">
                  <div
                    aria-label="5 out of 5"
                    className="flex gap-0.5 text-amber-400"
                  >
                    {Array.from({ length: 5 }).map((_, j) => (
                      <Star key={j} className="h-4 w-4 fill-current" aria-hidden />
                    ))}
                  </div>
                  <blockquote className="mt-4 text-[15px] leading-relaxed italic text-text">
                    “{t.quote}”
                  </blockquote>
                  <div className="mt-auto pt-6 flex items-center gap-3">
                    <span
                      className={`inline-flex h-9 w-9 items-center justify-center rounded-full text-white text-sm font-medium ${t.tone}`}
                      aria-hidden
                    >
                      {t.initials}
                    </span>
                    <div>
                      <p className="text-sm font-medium text-text leading-none">
                        {t.name}
                      </p>
                      <p className="text-xs text-muted mt-1">
                        {t.role} · {t.company}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
