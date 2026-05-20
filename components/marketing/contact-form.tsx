"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input, Label, Textarea } from "@/components/ui/input";
import { postContact, type ContactPayload } from "@/lib/api";
import { siteConfig } from "@/lib/site";

const schema = z.object({
  name: z.string().min(1, "Tell us your name"),
  email: z.string().email("Enter a valid email"),
  company: z.string().optional(),
  intent: z.enum(["sales", "support", "press", "other"]),
  message: z.string().min(10, "A few sentences, please"),
  hp_field: z.string().max(0).optional(),
});

type Values = z.infer<typeof schema>;

const INTENTS: Array<{ value: ContactPayload["intent"]; label: string }> = [
  { value: "sales", label: "Sales" },
  { value: "support", label: "Support" },
  { value: "press", label: "Press" },
  { value: "other", label: "Other" },
];

export function ContactForm({ defaultIntent }: { defaultIntent?: ContactPayload["intent"] }) {
  const mountedAt = React.useRef(Date.now());
  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      email: "",
      company: "",
      intent: defaultIntent ?? "sales",
      message: "",
      hp_field: "",
    },
  });

  const onSubmit = async (values: Values) => {
    if (Date.now() - mountedAt.current < 1200) return;
    if (values.hp_field) return;

    try {
      await postContact({
        name: values.name,
        email: values.email,
        company: values.company || undefined,
        intent: values.intent,
        message: values.message,
      });
      toast.success("Thanks. We'll be in touch within one business day.");
      reset();
    } catch (err) {
      // Try to map validation errors back, otherwise fall back to mailto
      const message = err instanceof Error ? err.message : "Send failed.";
      if (/email/i.test(message)) {
        setError("email", { message });
        return;
      }
      const subject = `[${values.intent}] BuildFlow contact from ${values.name}`;
      const body = `From: ${values.name} <${values.email}>${
        values.company ? `\nCompany: ${values.company}` : ""
      }\nIntent: ${values.intent}\n\n${values.message}`;
      window.location.href = `mailto:${siteConfig.email.contact}?subject=${encodeURIComponent(
        subject
      )}&body=${encodeURIComponent(body)}`;
      toast.info("Opening your mail app — our form endpoint isn't reachable.");
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="grid grid-cols-1 sm:grid-cols-2 gap-4"
    >
      <div className="sm:col-span-1">
        <Label htmlFor="name">Your name</Label>
        <Input
          id="name"
          autoComplete="name"
          aria-invalid={!!errors.name || undefined}
          {...register("name")}
          className="mt-1.5"
        />
        {errors.name && (
          <p className="mt-1 text-xs text-danger">{errors.name.message}</p>
        )}
      </div>

      <div className="sm:col-span-1">
        <Label htmlFor="email">Email</Label>
        <Input
          id="email"
          type="email"
          autoComplete="email"
          aria-invalid={!!errors.email || undefined}
          {...register("email")}
          className="mt-1.5"
        />
        {errors.email && (
          <p className="mt-1 text-xs text-danger">{errors.email.message}</p>
        )}
      </div>

      <div className="sm:col-span-1">
        <Label htmlFor="company">Company (optional)</Label>
        <Input
          id="company"
          autoComplete="organization"
          {...register("company")}
          className="mt-1.5"
        />
      </div>

      <div className="sm:col-span-1">
        <Label htmlFor="intent">What's this about?</Label>
        <select
          id="intent"
          {...register("intent")}
          className="mt-1.5 h-10 w-full rounded-[var(--radius-control)] border border-border bg-surface px-3 py-2 text-sm text-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          {INTENTS.map((i) => (
            <option key={i.value} value={i.value}>
              {i.label}
            </option>
          ))}
        </select>
      </div>

      <div className="sm:col-span-2">
        <Label htmlFor="message">Message</Label>
        <Textarea
          id="message"
          aria-invalid={!!errors.message || undefined}
          {...register("message")}
          className="mt-1.5"
          placeholder="Tell us what you're hoping to do."
        />
        {errors.message && (
          <p className="mt-1 text-xs text-danger">{errors.message.message}</p>
        )}
      </div>

      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden
        className="hidden"
        {...register("hp_field")}
      />

      <div className="sm:col-span-2 flex justify-end pt-2">
        <Button type="submit" disabled={isSubmitting} size="lg">
          {isSubmitting ? "Sending…" : "Send message"}
        </Button>
      </div>
    </form>
  );
}
