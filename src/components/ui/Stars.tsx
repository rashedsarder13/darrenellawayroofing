import { Star } from "lucide-react";

type StarsProps = {
  value: number;
  max?: number;
  size?: number;
  className?: string;
  /** Colour class for empty stars. */
  emptyClassName?: string;
};

/** Star rating with fractional fill, e.g. 4.9 out of 5. */
export function Stars({
  value,
  max = 5,
  size = 18,
  className = "",
  emptyClassName = "text-ink-300/40",
}: StarsProps) {
  const pct = Math.max(0, Math.min(100, (value / max) * 100));
  const row = (cls: string) =>
    Array.from({ length: max }, (_, i) => (
      <Star key={i} width={size} height={size} className={cls} fill="currentColor" strokeWidth={0} />
    ));

  return (
    <span
      role="img"
      aria-label={`Rated ${value} out of ${max}`}
      className={`relative inline-flex ${className}`}
    >
      <span className={`flex gap-0.5 ${emptyClassName}`}>{row("")}</span>
      <span className="absolute inset-0 flex gap-0.5 overflow-hidden text-copper-400" style={{ width: `${pct}%` }}>
        {row("shrink-0")}
      </span>
    </span>
  );
}
