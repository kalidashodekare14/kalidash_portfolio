"use client";

import { useState, type FormEvent } from "react";
import { Send } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { primaryActionClass } from "@/lib/styles";
import { cn } from "@/lib/utils";
import { contactFormSchema, type ContactFormValues } from "@/lib/validations";

type FormErrors = Partial<Record<keyof ContactFormValues, string>>;

const initialValues: ContactFormValues = {
  name: "",
  email: "",
  message: "",
};

const fieldClass =
  "rounded-xl border-(--border-hairline) bg-(--bg-canvas) px-4 text-base text-(--text-primary) placeholder:text-(--text-secondary) focus-visible:border-(--accent-primary) focus-visible:ring-2 focus-visible:ring-(--accent-primary)/30 md:text-base dark:border-(--border-hairline) dark:bg-(--bg-canvas)";

const inputClass = cn(fieldClass, "h-12");

export function ContactForm() {
  const [values, setValues] = useState<ContactFormValues>(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const handleChange = (field: keyof ContactFormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
    setSubmitError(null);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(false);
    setSubmitError(null);

    const parsed = contactFormSchema.safeParse(values);
    if (!parsed.success) {
      const fieldErrors = parsed.error.flatten().fieldErrors;
      setErrors({
        name: fieldErrors.name?.[0],
        email: fieldErrors.email?.[0],
        message: fieldErrors.message?.[0],
      });
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });

      if (!response.ok) {
        const data = (await response.json().catch(() => null)) as { error?: string } | null;
        throw new Error(data?.error ?? "Unable to send your message right now. Please try again later.");
      }

      setValues(initialValues);
      setErrors({});
      setSubmitted(true);
      toast.success("Message sent successfully");
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "Unable to send your message right now. Please try again later.";
      setSubmitError(message);
      toast.error(message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6" noValidate>
      {submitted ? (
        <div
          className="rounded-xl border border-(--accent-edge) bg-(--accent-tint) px-5 py-4 text-base leading-relaxed text-(--text-primary)"
          role="status"
        >
          Thanks for reaching out. Your inquiry has been received, and I&apos;ll get back to
          you soon.
        </div>
      ) : null}

      {submitError ? (
        <div
          className="rounded-xl border border-destructive/30 bg-destructive/10 px-5 py-4 text-base leading-relaxed text-destructive"
          role="alert"
        >
          {submitError}
        </div>
      ) : null}

      <div className="space-y-2.5">
        <label htmlFor="name" className="block text-base font-medium text-(--text-primary)">
          Name
        </label>
        <Input
          id="name"
          name="name"
          autoComplete="name"
          value={values.name}
          onChange={(e) => handleChange("name", e.target.value)}
          className={inputClass}
          placeholder="Your name"
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? "name-error" : undefined}
        />
        {errors.name ? (
          <p id="name-error" className="text-sm text-destructive">
            {errors.name}
          </p>
        ) : null}
      </div>

      <div className="space-y-2.5">
        <label htmlFor="email" className="block text-base font-medium text-(--text-primary)">
          Work Email
        </label>
        <Input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          value={values.email}
          onChange={(e) => handleChange("email", e.target.value)}
          className={inputClass}
          placeholder="you@company.com"
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "email-error" : undefined}
        />
        {errors.email ? (
          <p id="email-error" className="text-sm text-destructive">
            {errors.email}
          </p>
        ) : null}
      </div>

      <div className="space-y-2.5">
        <label htmlFor="message" className="block text-base font-medium text-(--text-primary)">
          Role / Interview Details
        </label>
        <Textarea
          id="message"
          name="message"
          value={values.message}
          onChange={(e) => handleChange("message", e.target.value)}
          className={cn(fieldClass, "min-h-36 resize-y py-3.5 md:text-base")}
          placeholder="Share the role, team, or interview details..."
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : undefined}
        />
        {errors.message ? (
          <p id="message-error" className="text-sm text-destructive">
            {errors.message}
          </p>
        ) : null}
      </div>

      <Button
        type="submit"
        disabled={submitting}
        className={cn(primaryActionClass, "h-12 w-full rounded-xl px-6 text-base")}
      >
        {submitting ? "Sending..." : "Send Inquiry"}
        <Send className="size-4" aria-hidden="true" />
      </Button>
    </form>
  );
}
