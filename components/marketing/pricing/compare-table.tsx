import * as React from "react";
import { Check, Minus } from "lucide-react";
import { cn } from "@/lib/cn";

type Cell = boolean | string;
type Row = { label: string; cells: [Cell, Cell, Cell, Cell] };
type Group = { name: string; rows: Row[] };

const PLANS = ["Free", "Pro", "Business", "Enterprise"] as const;

const GROUPS: Group[] = [
  {
    name: "Core",
    rows: [
      { label: "Workspaces", cells: ["1", "Unlimited", "Unlimited", "Unlimited"] },
      { label: "Projects per workspace", cells: ["3", "Unlimited", "Unlimited", "Unlimited"] },
      { label: "Members", cells: ["5", "Unlimited", "Unlimited", "Unlimited"] },
      { label: "Sprints & velocity", cells: [true, true, true, true] },
      { label: "Tasks with depth", cells: [true, true, true, true] },
      { label: "Time tracking", cells: [true, true, true, true] },
    ],
  },
  {
    name: "Collaboration",
    rows: [
      { label: "Comments & mentions", cells: [true, true, true, true] },
      { label: "Email digests", cells: [true, true, true, true] },
      { label: "Custom labels & priorities", cells: [true, true, true, true] },
      { label: "Guest members", cells: [false, true, true, true] },
    ],
  },
  {
    name: "Automation & API",
    rows: [
      { label: "Public REST API", cells: [false, true, true, true] },
      { label: "Webhooks", cells: [false, true, true, true] },
      { label: "AI insights (BYO model)", cells: [false, true, true, true] },
      { label: "Workflow automations", cells: [false, false, true, true] },
    ],
  },
  {
    name: "Security & compliance",
    rows: [
      { label: "Audit log", cells: ["30-day", "1-year", "Configurable", "Configurable"] },
      { label: "Soft-delete & restore", cells: [true, true, true, true] },
      { label: "SSO (OIDC)", cells: [false, false, true, true] },
      { label: "SAML SSO + SCIM", cells: [false, false, false, true] },
      { label: "Custom data residency", cells: [false, false, false, true] },
    ],
  },
  {
    name: "Support",
    rows: [
      { label: "Community", cells: [true, true, true, true] },
      { label: "Email support", cells: [false, true, true, true] },
      { label: "Priority support", cells: [false, false, true, true] },
      { label: "Dedicated engineer", cells: [false, false, false, true] },
      { label: "Self-host option", cells: [true, true, true, true] },
    ],
  },
];

function CellView({ value, plan }: { value: Cell; plan: string }) {
  if (value === true) {
    return (
      <>
        <span className="sr-only">{plan}: included</span>
        <Check className="h-4 w-4 text-primary mx-auto" aria-hidden />
      </>
    );
  }
  if (value === false) {
    return (
      <>
        <span className="sr-only">{plan}: not included</span>
        <Minus className="h-4 w-4 text-muted/60 mx-auto" aria-hidden />
      </>
    );
  }
  return (
    <span className="text-[13px] text-text font-medium">{value}</span>
  );
}

export function CompareTable() {
  return (
    <section
      aria-labelledby="compare-h2"
      className="container-wide py-16 lg:py-24"
    >
      <h2 id="compare-h2" className="text-h2">
        Compare plans
      </h2>
      <p className="mt-3 text-muted max-w-2xl">
        Every plan includes our open-source core, audit log, soft-delete, and
        export-anytime. Pick the support and scale level you need.
      </p>

      <div className="mt-10 overflow-x-auto">
        <table className="w-full text-left border-separate border-spacing-0 min-w-[720px]">
          <thead>
            <tr>
              <th
                scope="col"
                className="sticky left-0 bg-bg pb-4 pr-4 text-xs uppercase tracking-wide text-muted font-medium"
              />
              {PLANS.map((p, i) => (
                <th
                  key={p}
                  scope="col"
                  className={cn(
                    "pb-4 px-4 text-center text-sm font-semibold text-text",
                    i === 0 && "text-primary"
                  )}
                >
                  {p}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {GROUPS.map((g, gi) => (
              <React.Fragment key={g.name}>
                <tr className={cn(gi > 0 && "[&_th]:pt-10")}>
                  <th
                    scope="colgroup"
                    colSpan={5}
                    className="text-left text-xs font-semibold uppercase tracking-wider text-muted pb-3 border-b border-border"
                  >
                    {g.name}
                  </th>
                </tr>
                {g.rows.map((row) => (
                  <tr
                    key={row.label}
                    className="border-b border-border/60"
                  >
                    <th
                      scope="row"
                      className="sticky left-0 bg-bg py-3 pr-4 text-sm font-medium text-text"
                    >
                      {row.label}
                    </th>
                    {row.cells.map((c, i) => (
                      <td
                        key={i}
                        className="py-3 px-4 text-center align-middle"
                      >
                        <CellView value={c} plan={PLANS[i]} />
                      </td>
                    ))}
                  </tr>
                ))}
              </React.Fragment>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
