"use client";

import { Toaster as Sonner } from "sonner";
import { useTheme } from "next-themes";

export function Toaster() {
  const { resolvedTheme } = useTheme();
  return (
    <Sonner
      theme={(resolvedTheme as "light" | "dark") ?? "system"}
      position="top-right"
      closeButton
      toastOptions={{
        classNames: {
          toast:
            "rounded-[var(--radius-card)] border-border bg-surface text-text shadow-md",
          description: "text-muted",
        },
      }}
    />
  );
}
