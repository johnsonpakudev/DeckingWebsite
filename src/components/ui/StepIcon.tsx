export type StepIconName = "measure" | "quote" | "handover";

interface StepIconProps {
  name: StepIconName;
}

export function StepIcon({ name }: StepIconProps) {
  return (
    <span className="inline-flex h-14 w-14 items-center justify-center rounded border border-accent/40 bg-surface text-accent">
      {name === "measure" ? <MeasureIcon /> : null}
      {name === "quote" ? <QuoteIcon /> : null}
      {name === "handover" ? <HandoverIcon /> : null}
    </span>
  );
}

function MeasureIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" aria-hidden>
      <path
        d="M4 8.5h16v7H4z"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M8 8.5v3M12 8.5v4.5M16 8.5v3M6 8.5v2"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="square"
      />
    </svg>
  );
}

function QuoteIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" aria-hidden>
      <path
        d="M7 4.5h8.5L19 8v11.5H7z"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path d="M15.5 4.5V8H19" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M10 12h6M10 15h6M10 18h3.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="square"
      />
    </svg>
  );
}

function HandoverIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" aria-hidden>
      <path
        d="M4 13.5 12 6l8 7.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="miter"
      />
      <path d="M7 12.5V19h10v-6.5" stroke="currentColor" strokeWidth="1.5" />
      <path d="M10.5 19v-4h3v4" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}
