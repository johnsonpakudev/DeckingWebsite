import Link from "next/link";
import type { ReactNode } from "react";

interface ButtonProps {
  variant?: "primary" | "secondary" | "timber";
  href?: string;
  type?: "button" | "submit";
  children: ReactNode;
  className?: string;
  onClick?: () => void;
}

const variants: Record<"primary" | "secondary" | "timber", string> = {
  primary: "bg-accent text-accent-foreground hover:opacity-90",
  secondary:
    "border-[1.5px] border-accent bg-transparent text-accent hover:bg-accent/10",
  timber: "bg-timber text-timber-foreground hover:opacity-90",
};

export function Button({
  variant = "primary",
  href,
  type = "button",
  children,
  className = "",
  onClick,
}: ButtonProps) {
  const classes = `inline-flex items-center justify-center rounded px-5 py-2.5 font-label text-sm font-medium uppercase tracking-[0.15em] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${variants[variant]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={classes} onClick={onClick}>
      {children}
    </button>
  );
}
