import type { ReactNode } from "react";

type SectionHeadingProps = {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  id?: string;
  tone?: "light" | "dark";
  align?: "left" | "center";
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  intro,
  id,
  tone = "dark",
  align = "left",
  className = "",
}: SectionHeadingProps) {
  const onDark = tone === "light";
  return (
    <div className={`${align === "center" ? "mx-auto text-center" : ""} max-w-2xl ${className}`}>
      <p className={`eyebrow ${onDark ? "text-copper-300" : "text-copper-700"} ${align === "center" ? "justify-center" : ""}`}>
        {eyebrow}
      </p>
      <h2
        id={id}
        className={`mt-5 font-display text-4xl leading-[1.08] font-medium tracking-tight text-balance sm:text-5xl ${
          onDark ? "text-white" : "text-ink-900"
        }`}
      >
        {title}
      </h2>
      {intro ? (
        <p className={`mt-5 text-lg leading-relaxed text-pretty ${onDark ? "text-ink-300" : "text-ink-600"}`}>
          {intro}
        </p>
      ) : null}
    </div>
  );
}
