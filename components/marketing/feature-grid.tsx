import {
  LayoutDashboard,
  Timer,
  CheckSquare,
  Users,
  ShieldCheck,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { SectionReveal } from "./section-reveal";
import { Card, CardContent } from "@/components/ui/card";

type Feature = {
  icon: LucideIcon;
  title: string;
  desc: string;
};

const FEATURES: Feature[] = [
  {
    icon: LayoutDashboard,
    title: "Workspaces & projects",
    desc: "Group work by team, scope by project, never lose context.",
  },
  {
    icon: Timer,
    title: "Sprints & velocity",
    desc: "Plan in sprints, track burndown, learn from every cycle.",
  },
  {
    icon: CheckSquare,
    title: "Tasks with depth",
    desc: "Comments, time logs, attachments, labels, custom priorities.",
  },
  {
    icon: Users,
    title: "Roles & invites",
    desc: "Owner / admin / billing / member / guest. Invite by email, revoke in one click.",
  },
  {
    icon: ShieldCheck,
    title: "Audit-grade history",
    desc: "Every mutation logged, append-only, exportable. SOC2-ready by design.",
  },
  {
    icon: Sparkles,
    title: "AI insights",
    desc: "Sprint risk, blockers, summaries — powered by free/local models you can self-host.",
  },
];

export function FeatureGrid() {
  return (
    <section aria-labelledby="features-h2" className="py-24 lg:py-32">
      <div className="container-wide">
        <SectionReveal className="max-w-2xl mb-12">
          <p className="eyebrow">Built for flow</p>
          <h2 id="features-h2" className="text-h2 mt-3 text-balance">
            Everything your team needs.
            <br className="hidden sm:inline" />
            <span className="text-muted"> Nothing you don't.</span>
          </h2>
        </SectionReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map((f, i) => (
            <SectionReveal key={f.title} delay={i * 0.04}>
              <Card className="h-full hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary border border-primary/15">
                    <f.icon className="h-5 w-5" aria-hidden />
                  </span>
                  <h3 className="mt-4 text-h4">{f.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted">
                    {f.desc}
                  </p>
                </CardContent>
              </Card>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
