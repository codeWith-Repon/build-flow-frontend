"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { postNewsletter } from "@/lib/api";
import { siteConfig } from "@/lib/site";

const schema = z.object({
  email: z.string().email("Enter a valid email"),
  hp_field: z.string().max(0, "").optional(),
});

type Values = z.infer<typeof schema>;

export function NewsletterForm() {
  const mountedAt = React.useRef(Date.now());
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: { email: "", hp_field: "" },
  });

  const onSubmit = async (values: Values) => {
    if (Date.now() - mountedAt.current < 800) return; // spam guard
    if (values.hp_field) return;

    try {
      await postNewsletter(values.email);
      toast.success("You're on the list. Welcome.");
      reset();
    } catch {
      // Fall back to mailto so we never strand a user
      window.location.href = `mailto:${siteConfig.email.hello}?subject=${encodeURIComponent("Subscribe me to BuildFlow updates")}&body=${encodeURIComponent(values.email)}`;
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="flex gap-2"
    >
      <Input
        type="email"
        placeholder="you@team.com"
        autoComplete="email"
        aria-label="Email address"
        aria-invalid={!!errors.email || undefined}
        {...register("email")}
      />
      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden
        className="hidden"
        {...register("hp_field")}
      />
      <Button type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Sending…" : "Subscribe"}
      </Button>
    </form>
  );
}
