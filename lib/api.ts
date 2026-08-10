import { siteConfig } from "./site";

export type ApiEnvelope<T = unknown> = {
  statusCode: number;
  success: boolean;
  message: string;
  data?: T;
  errorType?: string;
  validationErrors?: Array<{ field: string; message: string }>;
};

export type InvitationStatus =
  | "pending"
  | "accepted"
  | "revoked"
  | "expired";

export type Invitation = {
  token: string;
  email: string;
  role: string;
  status: InvitationStatus;
  expiresAt: string;
  orgName: string;
  organizationName?: string;
  invitedBy?: { name?: string; email?: string };
};

export type FetchInvitationResult =
  | { ok: true; invitation: Invitation }
  | { ok: false; status: number; message: string };

export async function fetchInvitation(
  token: string,
  init?: RequestInit
): Promise<FetchInvitationResult> {
  const base = siteConfig.apiUrl.replace(/\/$/, "");
  const url = `${base}/invitations/${encodeURIComponent(token)}`;

  try {
    const res = await fetch(url, {
      ...init,
      headers: { Accept: "application/json", ...(init?.headers ?? {}) },
      cache: "no-store",
    });

    const body = (await res.json().catch(() => null)) as
      | ApiEnvelope<Invitation>
      | null;

    if (!res.ok || !body || body.success === false) {
      return {
        ok: false,
        status: res.status,
        message: body?.message ?? "Invitation not found or invalid.",
      };
    }

    const data = body.data;
    if (!data) {
      return {
        ok: false,
        status: res.status,
        message: body.message || "Invitation payload missing.",
      };
    }

    return {
      ok: true,
      invitation: {
        ...data,
        orgName: data.orgName ?? data.organizationName ?? "your team",
      },
    };
  } catch {
    return {
      ok: false,
      status: 0,
      message:
        "We couldn't reach the BuildFlow servers. Check your connection and try again.",
    };
  }
}

export type ContactPayload = {
  name: string;
  email: string;
  company?: string;
  intent: "sales" | "support" | "press" | "other";
  message: string;
};

export async function postContact(payload: ContactPayload) {
  const base = siteConfig.apiUrl.replace(/\/$/, "");
  const res = await fetch(`${base}/contact`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    const body = (await res.json().catch(() => null)) as ApiEnvelope | null;
    throw new Error(body?.message ?? `Request failed (${res.status})`);
  }
  return (await res.json()) as ApiEnvelope;
}

export async function postNewsletter(email: string) {
  const base = siteConfig.apiUrl.replace(/\/$/, "");
  const res = await fetch(`${base}/newsletter`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({ email }),
  });
  if (!res.ok) {
    const body = (await res.json().catch(() => null)) as ApiEnvelope | null;
    throw new Error(body?.message ?? `Request failed (${res.status})`);
  }
  return (await res.json()) as ApiEnvelope;
}

export type PlanLimits = {
  workspaces: number | null;
  projectsPerWorkspace: number | null;
  seats: number | null;
  apiKeys: number | null;
  webhooks: number | null;
};

export type PlanConfig = {
  id: string;
  key: string;
  name: string;
  priceCents: number;
  stripePriceId: string | null;
  isActive: boolean;
  isDefault: boolean;
  sortOrder: number;
  limits: PlanLimits;
};

// Live plan catalogue from the backend — public, no auth. Returns `null`
// (never throws) on any failure so the pricing page can fall back to its
// static copy instead of breaking for visitors when the API is unreachable
// (e.g. a cold start on a free-tier host).
export async function getPlans(): Promise<PlanConfig[] | null> {
  const base = siteConfig.apiUrl.replace(/\/$/, "");
  try {
    const res = await fetch(`${base}/plans`, {
      headers: { Accept: "application/json" },
      // Revalidate periodically rather than on every request — pricing
      // rarely changes and this is a static marketing page.
      next: { revalidate: 300 },
    });
    if (!res.ok) return null;
    const body = (await res.json().catch(() => null)) as
      | ApiEnvelope<PlanConfig[]>
      | null;
    if (!body?.success || !body.data) return null;
    return body.data
      .filter((p) => p.isActive)
      .sort((a, b) => a.sortOrder - b.sortOrder);
  } catch {
    return null;
  }
}

export function humanExpires(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  const now = Date.now();
  const diff = d.getTime() - now;
  const abs = Math.abs(diff);
  const day = 24 * 60 * 60 * 1000;
  const hour = 60 * 60 * 1000;
  const minute = 60 * 1000;

  const date = d.toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  if (abs < minute) return diff >= 0 ? "in a moment" : "just now";
  if (abs < hour) {
    const m = Math.round(abs / minute);
    return diff >= 0 ? `in ${m} min` : `${m} min ago`;
  }
  if (abs < day) {
    const h = Math.round(abs / hour);
    return diff >= 0 ? `in ${h}h (${date})` : `${h}h ago`;
  }
  const days = Math.round(abs / day);
  if (days < 30) return diff >= 0 ? `in ${days} days (${date})` : `${days} days ago`;
  return date;
}
