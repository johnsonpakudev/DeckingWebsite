"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Label } from "@/components/ui/Label";
import { Textarea } from "@/components/ui/Textarea";

interface LeadFormProps {
  variant: "contact" | "quote";
  compact?: boolean;
}

interface FieldErrors {
  name?: string;
  email?: string;
  message?: string;
}

interface FormValues {
  name: string;
  email: string;
  phone: string;
  message: string;
  projectType: string;
  timeframe: string;
}

const emptyValues: FormValues = {
  name: "",
  email: "",
  phone: "",
  message: "",
  projectType: "",
  timeframe: "",
};

function validate(values: FormValues): FieldErrors {
  const errors: FieldErrors = {};

  if (!values.name.trim()) {
    errors.name = "Name is required";
  }

  if (!values.email.trim() || !values.email.includes("@")) {
    errors.email = "A valid email is required";
  }

  if (!values.message.trim()) {
    errors.message = "Message is required";
  }

  return errors;
}

export function LeadForm({ variant, compact = false }: LeadFormProps) {
  const [values, setValues] = useState<FormValues>(emptyValues);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [bannerError, setBannerError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBannerError(null);

    const errors = validate(values);
    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) {
      return;
    }

    const payload =
      variant === "contact"
        ? {
            source: "contact" as const,
            name: values.name.trim(),
            email: values.email.trim(),
            phone: values.phone.trim(),
            message: values.message.trim(),
          }
        : {
            source: "quote" as const,
            name: values.name.trim(),
            email: values.email.trim(),
            phone: values.phone.trim(),
            message: values.message.trim(),
            projectType: values.projectType.trim(),
            timeframe: values.timeframe.trim(),
          };

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        setBannerError("Could not send — try again.");
        return;
      }

      setIsSuccess(true);
    } catch {
      setBannerError("Could not send — try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  if (isSuccess) {
    return (
      <p className="rounded border border-border bg-card px-3 py-4 text-sm text-foreground">
        Thanks — your {variant === "quote" ? "quote request" : "message"} was
        received. This template does not send email yet.
      </p>
    );
  }

  const compactInput = compact ? "!px-2.5 !py-1.5 text-sm" : "";
  const compactLabel = compact ? "!mb-1" : "";

  return (
    <form
      className={`grid gap-4 ${compact ? "grid-cols-2 gap-x-2.5 gap-y-2.5" : "max-w-xl"}`}
      onSubmit={handleSubmit}
      noValidate
    >
      {bannerError ? (
        <p
          className={`rounded border border-timber px-3 py-2 text-sm text-foreground ${compact ? "col-span-2" : ""}`}
          role="alert"
        >
          {bannerError}
        </p>
      ) : null}

      <div>
        <Label htmlFor="name" className={compactLabel}>
          Name
        </Label>
        <Input
          id="name"
          name="name"
          value={values.name}
          className={compactInput}
          onChange={(event) => setValues((current) => ({ ...current, name: event.target.value }))}
        />
        {fieldErrors.name ? (
          <p className="mt-1 text-sm text-accent">{fieldErrors.name}</p>
        ) : null}
      </div>

      <div>
        <Label htmlFor="email" className={compactLabel}>
          Email
        </Label>
        <Input
          id="email"
          name="email"
          type="email"
          value={values.email}
          className={compactInput}
          onChange={(event) => setValues((current) => ({ ...current, email: event.target.value }))}
        />
        {fieldErrors.email ? (
          <p className="mt-1 text-sm text-accent">{fieldErrors.email}</p>
        ) : null}
      </div>

      <div>
        <Label htmlFor="phone" className={compactLabel}>
          Phone
        </Label>
        <Input
          id="phone"
          name="phone"
          type="tel"
          value={values.phone}
          className={compactInput}
          onChange={(event) => setValues((current) => ({ ...current, phone: event.target.value }))}
        />
      </div>

      {variant === "quote" ? (
        <div>
          <Label htmlFor="projectType" className={compactLabel}>
            Project type
          </Label>
          <Input
            id="projectType"
            name="projectType"
            value={values.projectType}
            className={compactInput}
            onChange={(event) =>
              setValues((current) => ({ ...current, projectType: event.target.value }))
            }
          />
        </div>
      ) : null}

      {variant === "quote" && !compact ? (
        <div>
          <Label htmlFor="timeframe">Timeframe</Label>
          <Input
            id="timeframe"
            name="timeframe"
            value={values.timeframe}
            onChange={(event) =>
              setValues((current) => ({ ...current, timeframe: event.target.value }))
            }
          />
        </div>
      ) : null}

      <div className={compact ? "col-span-2" : undefined}>
        <Label htmlFor="message" className={compactLabel}>
          Message
        </Label>
        <Textarea
          id="message"
          name="message"
          rows={compact ? 2 : 5}
          value={values.message}
          className={compact ? "min-h-0 !h-16 !min-h-0 resize-none !px-2.5 !py-1.5 text-sm" : undefined}
          onChange={(event) =>
            setValues((current) => ({ ...current, message: event.target.value }))
          }
        />
        {fieldErrors.message ? (
          <p className="mt-1 text-sm text-accent">{fieldErrors.message}</p>
        ) : null}
      </div>

      <div className={compact ? "col-span-2" : undefined}>
        <Button
          type="submit"
          variant={variant === "quote" ? "timber" : "primary"}
          className={compact ? "w-full !py-2 text-xs" : undefined}
        >
          {isSubmitting ? "Sending…" : variant === "quote" ? "Book a measure & quote" : "Send"}
        </Button>
      </div>
    </form>
  );
}
