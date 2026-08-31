import type { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  tone?: "light" | "dark";
  className?: string;
}

const tones: Record<"light" | "dark", string> = {
  light: "bg-card text-foreground border border-border",
  dark: "bg-primary text-on-dark border border-border",
};

export function Card({ children, tone = "light", className = "" }: CardProps) {
  return (
    <div className={`overflow-hidden rounded ${tones[tone]} ${className}`}>
      {children}
    </div>
  );
}
