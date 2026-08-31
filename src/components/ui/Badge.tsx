interface BadgeProps {
  children: string;
  tone?: "accent" | "timber";
}

const tones: Record<"accent" | "timber", string> = {
  accent: "border-accent/40 text-accent",
  timber: "border-timber/50 text-timber",
};

export function Badge({ children, tone = "accent" }: BadgeProps) {
  return (
    <span
      className={`inline-flex rounded-full border px-2.5 py-0.5 font-label text-[11px] font-medium uppercase tracking-[0.15em] ${tones[tone]}`}
    >
      {children}
    </span>
  );
}
