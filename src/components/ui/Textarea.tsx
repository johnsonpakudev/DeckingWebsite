import type { TextareaHTMLAttributes } from "react";

export function Textarea({
  className = "",
  rows,
  ...props
}: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      rows={rows}
      {...props}
      className={`${rows ? "" : "min-h-32"} w-full rounded border border-border bg-card px-3 py-2.5 text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${className}`}
    />
  );
}
