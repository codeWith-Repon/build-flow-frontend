import * as React from "react";
import Link from "next/link";
import { cn } from "@/lib/cn";

export function LogoMark({
  className,
  ...props
}: React.SVGProps<SVGSVGElement>) {
  const id = React.useId();
  return (
    <svg
      viewBox="0 0 32 32"
      aria-hidden
      className={cn("h-7 w-7", className)}
      {...props}
    >
      <defs>
        <linearGradient id={`bf-grad-${id}`} x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#4F46E5" />
          <stop offset="1" stopColor="#06B6D4" />
        </linearGradient>
      </defs>
      <rect
        x="1.5"
        y="1.5"
        width="29"
        height="29"
        rx="8"
        fill={`url(#bf-grad-${id})`}
      />
      {/* Bracket-to-arrow mark */}
      <path
        d="M11 9.5 L8 9.5 L8 22.5 L11 22.5"
        fill="none"
        stroke="white"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M17 11 L23.5 16 L17 21"
        fill="none"
        stroke="white"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Logo({
  className,
  href = "/",
  showWordmark = true,
}: {
  className?: string;
  href?: string;
  showWordmark?: boolean;
}) {
  return (
    <Link
      href={href}
      aria-label="BuildFlow home"
      className={cn(
        "inline-flex items-center gap-2 rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
        className
      )}
    >
      <LogoMark />
      {showWordmark && (
        <span className="text-[17px] font-bold tracking-[-0.02em] text-text">
          BuildFlow
        </span>
      )}
    </Link>
  );
}
