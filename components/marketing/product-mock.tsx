import { cn } from "@/lib/cn";
import {
  CheckCircle2,
  Flag,
  MessageSquare,
  Paperclip,
  Sparkles,
} from "lucide-react";

type Task = {
  title: string;
  tag: string;
  tagColor: "indigo" | "cyan" | "amber" | "emerald" | "slate" | "rose";
  priority?: "high" | "med" | "low";
  comments?: number;
  attachments?: number;
  members: string[]; // initials
  ai?: boolean;
  done?: boolean;
};

const COLUMNS: Array<{ name: string; count: number; tasks: Task[] }> = [
  {
    name: "Backlog",
    count: 12,
    tasks: [
      {
        title: "Index audit logs for full-text search",
        tag: "Infra",
        tagColor: "indigo",
        priority: "med",
        comments: 3,
        members: ["RM", "AP"],
      },
      {
        title: "Onboarding email — drip #2",
        tag: "Growth",
        tagColor: "cyan",
        comments: 1,
        members: ["LK"],
      },
    ],
  },
  {
    name: "In progress",
    count: 5,
    tasks: [
      {
        title: "Sprint retro: AI insights",
        tag: "Sprint",
        tagColor: "amber",
        priority: "high",
        comments: 8,
        attachments: 2,
        members: ["RM", "SJ", "AP"],
        ai: true,
      },
      {
        title: "Soft-delete restore flow",
        tag: "Backend",
        tagColor: "indigo",
        priority: "med",
        comments: 2,
        members: ["DM"],
      },
      {
        title: "Public invitation preview UI",
        tag: "Frontend",
        tagColor: "cyan",
        priority: "med",
        members: ["SJ"],
      },
    ],
  },
  {
    name: "Done",
    count: 24,
    tasks: [
      {
        title: "Webhook signature verification",
        tag: "Security",
        tagColor: "rose",
        members: ["DM", "RM"],
        done: true,
      },
      {
        title: "Subscription tier matrix",
        tag: "Billing",
        tagColor: "emerald",
        members: ["LK"],
        done: true,
      },
    ],
  },
];

const TAG_STYLES: Record<Task["tagColor"], string> = {
  indigo:
    "bg-indigo-500/10 text-indigo-600 dark:text-indigo-300 border-indigo-500/20",
  cyan: "bg-cyan-500/10 text-cyan-600 dark:text-cyan-300 border-cyan-500/20",
  amber:
    "bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/20",
  emerald:
    "bg-emerald-500/10 text-emerald-600 dark:text-emerald-300 border-emerald-500/20",
  rose: "bg-rose-500/10 text-rose-600 dark:text-rose-300 border-rose-500/20",
  slate: "bg-slate-500/10 text-slate-700 dark:text-slate-300 border-slate-500/20",
};

const PRIORITY_DOT: Record<NonNullable<Task["priority"]>, string> = {
  high: "bg-rose-500",
  med: "bg-amber-500",
  low: "bg-emerald-500",
};

const AVATAR_TONES = [
  "bg-indigo-500",
  "bg-cyan-500",
  "bg-emerald-500",
  "bg-amber-500",
  "bg-rose-500",
];

function Avatars({ list }: { list: string[] }) {
  return (
    <div className="flex -space-x-1.5">
      {list.map((initials, i) => (
        <span
          key={initials + i}
          className={cn(
            "inline-flex items-center justify-center h-5 w-5 rounded-full text-[10px] font-medium text-white ring-2 ring-surface",
            AVATAR_TONES[i % AVATAR_TONES.length]
          )}
          aria-hidden
        >
          {initials}
        </span>
      ))}
    </div>
  );
}

function TaskCard({ task }: { task: Task }) {
  return (
    <div className="rounded-lg border border-border bg-surface p-3 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-start gap-2">
        {task.done ? (
          <CheckCircle2
            className="h-4 w-4 text-success shrink-0 mt-0.5"
            aria-hidden
          />
        ) : (
          <Flag
            className="h-4 w-4 text-muted shrink-0 mt-0.5"
            aria-hidden
          />
        )}
        <p
          className={cn(
            "text-[13px] leading-snug text-text font-medium",
            task.done && "line-through text-muted"
          )}
        >
          {task.title}
        </p>
      </div>
      <div className="mt-3 flex items-center gap-2 flex-wrap">
        <span
          className={cn(
            "inline-flex items-center text-[10px] font-medium px-1.5 py-0.5 rounded border",
            TAG_STYLES[task.tagColor]
          )}
        >
          {task.tag}
        </span>
        {task.priority && (
          <span className="inline-flex items-center gap-1 text-[10px] text-muted">
            <span className={cn("h-1.5 w-1.5 rounded-full", PRIORITY_DOT[task.priority])} />
            {task.priority}
          </span>
        )}
        {task.ai && (
          <span className="inline-flex items-center gap-1 text-[10px] text-primary">
            <Sparkles className="h-3 w-3" aria-hidden /> AI
          </span>
        )}
      </div>
      <div className="mt-3 flex items-center justify-between">
        <div className="flex items-center gap-2 text-[10px] text-muted">
          {task.comments ? (
            <span className="inline-flex items-center gap-1">
              <MessageSquare className="h-3 w-3" aria-hidden /> {task.comments}
            </span>
          ) : null}
          {task.attachments ? (
            <span className="inline-flex items-center gap-1">
              <Paperclip className="h-3 w-3" aria-hidden /> {task.attachments}
            </span>
          ) : null}
        </div>
        <Avatars list={task.members} />
      </div>
    </div>
  );
}

export function ProductMock({
  className,
  floating = false,
}: {
  className?: string;
  floating?: boolean;
}) {
  return (
    <div
      className={cn(
        "rounded-[14px] border border-border bg-surface shadow-lg overflow-hidden",
        floating && "animate-mock-float",
        className
      )}
      aria-label="BuildFlow product preview"
      role="img"
    >
      {/* browser chrome */}
      <div className="flex items-center gap-2 px-3 py-2.5 border-b border-border bg-surface-2">
        <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
        <div className="ml-3 flex-1 max-w-[260px]">
          <div className="rounded-md bg-surface border border-border px-2.5 py-1 text-[11px] text-muted text-center">
            app.buildflow.io / acme / sprint-12
          </div>
        </div>
      </div>

      {/* kanban */}
      <div className="p-4 grid grid-cols-3 gap-3 bg-surface-2/40">
        {COLUMNS.map((col) => (
          <section
            key={col.name}
            aria-label={col.name}
            className="flex flex-col gap-2"
          >
            <header className="flex items-center justify-between px-1">
              <h4 className="text-[11px] font-semibold tracking-wide uppercase text-muted">
                {col.name}
              </h4>
              <span className="text-[10px] text-muted">{col.count}</span>
            </header>
            <div className="flex flex-col gap-2">
              {col.tasks.map((t) => (
                <TaskCard key={t.title} task={t} />
              ))}
              <button
                type="button"
                tabIndex={-1}
                aria-hidden
                className="text-[11px] text-muted text-left px-2 py-1.5 rounded-md border border-dashed border-border hover:bg-surface/50"
              >
                + Add task
              </button>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
