type LogoProps = {
  tone?: "light" | "dark";
  className?: string;
};

/** Roof-pitch monogram and wordmark. */
export function Logo({ tone = "light", className = "" }: LogoProps) {
  const text = tone === "light" ? "text-white" : "text-ink-900";
  const sub = tone === "light" ? "text-copper-300" : "text-copper-700";

  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <LogoMark />
      <span className="flex flex-col leading-none">
        <span className={`font-display text-[1.15rem] font-medium tracking-tight ${text}`}>
          Darren Ellaway
        </span>
        <span className={`mt-1 text-[0.62rem] font-semibold tracking-[0.34em] uppercase ${sub}`}>
          Roofing
        </span>
      </span>
    </span>
  );
}

export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      aria-hidden="true"
      className={`h-10 w-10 shrink-0 ${className}`}
    >
      <rect width="40" height="40" rx="2" className="fill-ink-800" />
      <path
        d="M7 24 20 12l13 12"
        fill="none"
        className="stroke-copper-400"
        strokeWidth="2.6"
        strokeLinecap="square"
      />
      <path d="M12 29h16" className="stroke-white/70" strokeWidth="1.6" />
    </svg>
  );
}
