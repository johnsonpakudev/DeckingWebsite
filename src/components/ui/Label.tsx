import type { LabelHTMLAttributes } from "react";

export function Label({
  className = "",
  ...props
}: LabelHTMLAttributes<HTMLLabelElement>) {
  return (
    <label
      {...props}
      className={`mb-1.5 block font-label text-xs font-medium uppercase tracking-[0.15em] text-foreground ${className}`}
    />
  );
}
