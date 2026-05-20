import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import { SectionReveal } from "./section-reveal";

export type FaqItem = { q: string; a: string };

export const LANDING_FAQ: FaqItem[] = [
  {
    q: "What makes BuildFlow different from Jira/Linear/Asana?",
    a: "We're calmer, faster, and open-source at the core. You can self-host. AI is built-in but local-first, never trained on your data.",
  },
  {
    q: "Is the free plan really free?",
    a: "Yes. Up to 5 members, 1 workspace, 3 projects. Forever. No credit card.",
  },
  {
    q: "Can I self-host BuildFlow?",
    a: "Yes. The backend is open-source (MIT). One-line Docker deploy. Bring your own Postgres.",
  },
  {
    q: "How does the AI work without paid AI providers?",
    a: "We use open-source models (Llama, Mistral) via Ollama / Groq's free tier, or you plug in your own. Your data stays in your tenancy.",
  },
  {
    q: "What's your security posture?",
    a: "JWT with refresh-rotation, CSRF on cookie endpoints, bcrypt with timing-safe compare, append-only audit log, soft-delete by default. Full details on /security.",
  },
  {
    q: "Can I export my data?",
    a: "Yes, any time, in JSON or CSV. GDPR delete is one click.",
  },
];

export function FAQ({
  items = LANDING_FAQ,
  title = "Frequently asked",
  eyebrow = "FAQ",
}: {
  items?: FaqItem[];
  title?: string;
  eyebrow?: string;
}) {
  return (
    <section aria-labelledby="faq-h2" className="py-24 lg:py-32 border-t border-border">
      <div className="container-wide grid lg:grid-cols-12 gap-12">
        <SectionReveal className="lg:col-span-4">
          <p className="eyebrow">{eyebrow}</p>
          <h2 id="faq-h2" className="text-h2 mt-3">
            {title}
          </h2>
        </SectionReveal>
        <SectionReveal className="lg:col-span-8">
          <Accordion type="single" collapsible className="w-full">
            {items.map((item, i) => (
              <AccordionItem
                key={item.q}
                value={`item-${i}`}
              >
                <AccordionTrigger>{item.q}</AccordionTrigger>
                <AccordionContent>{item.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </SectionReveal>
      </div>
    </section>
  );
}
