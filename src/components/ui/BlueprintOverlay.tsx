export function BlueprintOverlay() {
  return (
    <svg
      className="pointer-events-none absolute inset-0 h-full w-full text-accent opacity-[0.08]"
      viewBox="0 0 800 240"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden
    >
      <g fill="none" stroke="currentColor" strokeWidth="1.25">
        <path d="M40 180 L220 60 L400 180" />
        <path d="M220 60 L220 180" />
        <path d="M400 180 L580 70 L760 180" />
        <path d="M580 70 L580 180" />
        <path d="M0 200 H800" />
        <path d="M0 40 H800" />
        <path d="M120 0 V240" />
        <path d="M680 0 V240" />
      </g>
    </svg>
  );
}
