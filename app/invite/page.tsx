import type { Metadata } from "next";
import Link from "next/link";
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  Mail,
  ShieldX,
  XCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { fetchInvitation, humanExpires, type Invitation } from "@/lib/api";
import { appHref, siteConfig } from "@/lib/site";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Invitation",
  description:
    "You've been invited to a BuildFlow workspace. Review and accept.",
  path: "/invite",
  noIndex: true,
});

// Always render fresh — invitation state is mutable on the server.
export const dynamic = "force-dynamic";

type SearchParams = { token?: string | string[] };

export default async function InvitePage(props: PageProps<"/invite">) {
  const sp = (await props.searchParams) as SearchParams;
  const tokenRaw = Array.isArray(sp.token) ? sp.token[0] : sp.token;
  const token = (tokenRaw ?? "").trim();

  if (!token) {
    return (
      <div className="container-wide py-16 lg:py-24">
        <Card>
          <Header
            icon={<Mail className="h-6 w-6" aria-hidden />}
            tone="muted"
            title="No invitation token"
            subtitle="This invitation link looks incomplete."
          />
          <div className="p-6 pt-0">
            <p className="text-sm text-muted">
              Ask your inviter to resend the link, or contact us at{" "}
              <a
                href={`mailto:${siteConfig.email.contact}`}
                className="text-primary hover:underline"
              >
                {siteConfig.email.contact}
              </a>
              .
            </p>
            <Buttons token="" disablePrimary />
          </div>
        </Card>
      </div>
    );
  }

  const result = await fetchInvitation(token);

  if (!result.ok) {
    const is404 = result.status === 404 || result.status === 410;
    return (
      <div className="container-wide py-16 lg:py-24">
        <Card>
          <Header
            icon={<XCircle className="h-6 w-6" aria-hidden />}
            tone="danger"
            title={is404 ? "Invitation not found or invalid." : "Couldn't load invitation"}
            subtitle={result.message}
          />
          <div className="p-6 pt-0">
            <Buttons token={token} disablePrimary />
          </div>
        </Card>
      </div>
    );
  }

  return <InvitationView invitation={result.invitation} token={token} />;
}

function InvitationView({
  invitation,
  token,
}: {
  invitation: Invitation;
  token: string;
}) {
  const expires = humanExpires(invitation.expiresAt);

  return (
    <div className="container-wide py-16 lg:py-24">
      <Card>
        <div
          aria-hidden
          className="h-2 w-full rounded-t-[var(--radius-card)] bg-gradient-to-r from-indigo-500 via-violet-500 to-cyan-500"
        />

        <Header
          icon={
            invitation.status === "pending" ? (
              <Mail className="h-6 w-6" aria-hidden />
            ) : invitation.status === "accepted" ? (
              <CheckCircle2 className="h-6 w-6" aria-hidden />
            ) : invitation.status === "expired" ? (
              <Clock className="h-6 w-6" aria-hidden />
            ) : (
              <ShieldX className="h-6 w-6" aria-hidden />
            )
          }
          tone={
            invitation.status === "accepted"
              ? "success"
              : invitation.status === "revoked"
              ? "danger"
              : invitation.status === "expired"
              ? "warning"
              : "primary"
          }
          title={`You've been invited to ${invitation.orgName}`}
          subtitle={
            <>
              as <strong className="text-text">{invitation.role}</strong> · for{" "}
              <strong className="text-text">{invitation.email}</strong>
            </>
          }
        />

        <div className="p-6 pt-0">
          <div className="rounded-[var(--radius-control)] border border-border bg-surface-2/50 px-4 py-3 text-sm text-muted">
            <span className="font-medium text-text">Expires:</span> {expires}
          </div>

          <StatusBlock invitation={invitation} token={token} />

          <p className="mt-8 text-xs text-muted">
            By accepting, you'll be redirected to {siteConfig.appUrl} to log
            in or create your account.
          </p>
        </div>
      </Card>
    </div>
  );
}

function StatusBlock({
  invitation,
  token,
}: {
  invitation: Invitation;
  token: string;
}) {
  switch (invitation.status) {
    case "pending":
      return (
        <>
          <p className="mt-6 text-[15px] text-text">
            Accept the invitation and we'll take you to{" "}
            <strong className="font-semibold">{invitation.orgName}</strong> in
            your dashboard.
          </p>
          <div className="mt-6 flex flex-col sm:flex-row gap-3">
            <Button asChild size="lg" className="sm:flex-1">
              <a href={appHref("/invite", token)}>Accept invitation</a>
            </Button>
            <Button asChild variant="secondary" size="lg">
              <a href={appHref("/login", token)}>Log in</a>
            </Button>
            <Button asChild variant="ghost" size="lg">
              <a href={appHref("/register", token)}>Create account</a>
            </Button>
          </div>
        </>
      );
    case "accepted":
      return (
        <>
          <p className="mt-6 inline-flex items-center gap-2 text-[15px] text-success">
            <CheckCircle2 className="h-5 w-5" aria-hidden />
            Already accepted.
          </p>
          <p className="mt-3 text-sm text-muted">
            Open your workspace and continue where you left off.
          </p>
          <Buttons token={token} primaryLabel="Open your workspace" />
        </>
      );
    case "revoked":
      return (
        <>
          <p className="mt-6 inline-flex items-center gap-2 text-[15px] text-danger">
            <ShieldX className="h-5 w-5" aria-hidden />
            This invitation was revoked.
          </p>
          <p className="mt-3 text-sm text-muted">
            Ask the workspace owner to send a new one, or contact us if you
            think this is a mistake.
          </p>
          <Buttons token={token} disablePrimary />
        </>
      );
    case "expired":
      return (
        <>
          <p className="mt-6 inline-flex items-center gap-2 text-[15px] text-warning">
            <AlertTriangle className="h-5 w-5" aria-hidden />
            This invitation has expired.
          </p>
          <p className="mt-3 text-sm text-muted">
            Ask the workspace owner to send a new one.
          </p>
          <Buttons token={token} disablePrimary />
        </>
      );
  }
}

/* ---------- subcomponents ---------- */

type Tone = "muted" | "primary" | "success" | "warning" | "danger";

function Card({ children }: { children: React.ReactNode }) {
  return (
    <div className="max-w-2xl mx-auto rounded-[var(--radius-card)] border border-border bg-surface shadow-md overflow-hidden">
      {children}
    </div>
  );
}

function Header({
  icon,
  title,
  subtitle,
  tone,
}: {
  icon: React.ReactNode;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  tone: Tone;
}) {
  const toneClasses: Record<Tone, string> = {
    primary: "bg-primary/10 text-primary border-primary/20",
    success: "bg-success/10 text-success border-success/20",
    warning: "bg-warning/10 text-warning border-warning/20",
    danger: "bg-danger/10 text-danger border-danger/20",
    muted: "bg-surface-2 text-muted border-border",
  };
  return (
    <div className="p-6 pb-3">
      <span
        className={`inline-flex h-11 w-11 items-center justify-center rounded-full border ${toneClasses[tone]}`}
      >
        {icon}
      </span>
      <h1 className="mt-4 text-h3">{title}</h1>
      {subtitle && (
        <p className="mt-2 text-[15px] text-muted">{subtitle}</p>
      )}
    </div>
  );
}

function Buttons({
  token,
  disablePrimary,
  primaryLabel = "Open dashboard",
}: {
  token: string;
  disablePrimary?: boolean;
  primaryLabel?: string;
}) {
  return (
    <div className="mt-6 flex flex-col sm:flex-row gap-3">
      {!disablePrimary && (
        <Button asChild size="lg" className="sm:flex-1">
          <a href={appHref("/", token)}>{primaryLabel}</a>
        </Button>
      )}
      <Button asChild variant="secondary" size="lg">
        <a href={appHref("/login", token)}>Log in</a>
      </Button>
      <Button asChild variant="ghost" size="lg">
        <Link href="/">Back to home</Link>
      </Button>
    </div>
  );
}
