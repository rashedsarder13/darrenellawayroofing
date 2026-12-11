"use client";

import Image from "next/image";
import { useId, useState } from "react";
import { ChevronsLeftRight } from "lucide-react";
import type { BeforeAfterPair } from "@/data/gallery";

/** Drag or use the keyboard to compare genuine before and after photos of one job. */
export function BeforeAfter({ pair }: { pair: BeforeAfterPair }) {
  const [pos, setPos] = useState(50);
  const id = useId();

  return (
    <figure>
      <div
        className="relative overflow-hidden bg-ink-800"
        style={{ aspectRatio: `${pair.width} / ${pair.height}` }}
      >
        <Image src={pair.after.src} alt={pair.after.alt} fill sizes="(min-width: 1024px) 600px, 100vw" className="object-cover" />
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
          <Image src={pair.before.src} alt={pair.before.alt} fill sizes="(min-width: 1024px) 600px, 100vw" className="object-cover" />
        </div>
        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 w-0.5 bg-white" style={{ left: `${pos}%` }}>
          <span className="absolute top-1/2 left-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-ink-900 shadow-lg">
            <ChevronsLeftRight size={18} />
          </span>
        </div>
        <span className="absolute top-3 left-3 bg-ink-950/75 px-2 py-1 text-xs font-semibold tracking-wider text-white uppercase">Before</span>
        <span className="absolute top-3 right-3 bg-copper-400 px-2 py-1 text-xs font-semibold tracking-wider text-ink-950 uppercase">After</span>
        <label htmlFor={id} className="sr-only">
          Compare before and after: {pair.title}
        </label>
        <input
          id={id}
          type="range"
          min={0}
          max={100}
          value={pos}
          onChange={(e) => setPos(Number(e.target.value))}
          className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
        />
      </div>
      <figcaption className="mt-3 font-display text-lg text-white">{pair.title}</figcaption>
    </figure>
  );
}
