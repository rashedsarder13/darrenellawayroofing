"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, Expand, Info, X } from "lucide-react";
import { business } from "@/data/site";
import { beforeAfterPairs, galleryItems } from "@/data/gallery";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BeforeAfter } from "@/components/BeforeAfter";

// Bento placement for up to seven tiles; any extra tiles fall back to single cells.
const layout = [
  "sm:col-span-2 lg:col-span-2 lg:row-span-2",
  "",
  "",
  "sm:col-span-2 lg:col-span-2",
  "",
  "",
  "sm:col-span-2 lg:col-span-2",
];

export function Gallery() {
  const [index, setIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);
  const allGenuine = galleryItems.every((item) => !item.illustrative);
  const count = galleryItems.length;

  const open = (i: number, trigger: HTMLElement) => {
    triggerRef.current = trigger;
    setIndex(i);
  };
  const close = useCallback(() => dialogRef.current?.close(), []);
  const step = useCallback(
    (dir: 1 | -1) => setIndex((i) => (i === null ? i : (i + dir + count) % count)),
    [count],
  );

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || index === null || dialog.open) return;
    dialog.showModal();
    document.body.style.overflow = "hidden";
  }, [index]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const onClose = () => {
      document.body.style.overflow = "";
      setIndex(null);
      triggerRef.current?.focus();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    dialog.addEventListener("close", onClose);
    dialog.addEventListener("keydown", onKey);
    return () => {
      dialog.removeEventListener("close", onClose);
      dialog.removeEventListener("keydown", onKey);
    };
  }, [step]);

  const current = index === null ? null : galleryItems[index];

  return (
    <section id="work" aria-labelledby="work-title" className="bg-ink-900 py-24 text-white sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            id="work-title"
            tone="light"
            eyebrow="Our work"
            title={allGenuine ? "Recent Roofing Projects" : "The Roofing Work We Carry Out"}
            intro={
              allGenuine
                ? "A selection of recent roofs completed across Cardiff and the surrounding areas."
                : "Slate and tile pitched roofs, flat roofing, lead work and rainwater goods: the kinds of roofing we look after for homeowners."
            }
          />
          <a
            href={business.links.facebook}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost-light w-fit shrink-0"
          >
            See recent jobs on Facebook
            <ArrowUpRight size={15} aria-hidden="true" />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </div>

        {!allGenuine && (
          <p className="mt-10 flex max-w-3xl gap-3 border-l-2 border-copper-400 bg-white/[0.04] px-5 py-4 text-sm leading-relaxed text-ink-300">
            <Info size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-copper-300" />
            <span>
              <strong className="font-semibold text-white">Illustrative photography.</strong> These
              images show the types of roofing we carry out. They are not photographs of our own
              projects. For Darren&apos;s recent jobs, visit our{" "}
              <a
                href={business.links.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-copper-300 underline underline-offset-2 hover:text-copper-200"
              >
                Facebook page
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
              .
            </span>
          </p>
        )}

        <ul className="mt-12 grid gap-3 sm:auto-rows-[220px] sm:grid-cols-2 lg:auto-rows-[240px] lg:grid-cols-4 lg:gap-4">
          {galleryItems.map((item, i) => (
            <li key={item.src} className={layout[i] ?? ""}>
              <button
                type="button"
                onClick={(e) => open(i, e.currentTarget)}
                className="group relative block aspect-[4/3] h-full w-full overflow-hidden bg-ink-800 text-left sm:aspect-auto"
                aria-label={`View larger: ${item.title}${item.illustrative ? " (illustrative photo)" : ""}`}
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes={i === 0 ? "(min-width: 1024px) 640px, 100vw" : "(min-width: 1024px) 640px, (min-width: 640px) 50vw, 100vw"}
                  className="object-cover transition-transform duration-[1.2s] ease-out-soft group-hover:scale-[1.05]"
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-ink-950/85 via-ink-950/10 to-transparent opacity-90 transition-opacity duration-500 group-hover:opacity-100"
                />
                {item.illustrative && (
                  <span className="absolute top-3 left-3 bg-ink-950/75 px-2 py-1 text-[0.65rem] font-semibold tracking-[0.14em] text-white/80 uppercase backdrop-blur-sm">
                    Illustrative
                  </span>
                )}
                <span
                  aria-hidden="true"
                  className="absolute top-3 right-3 flex h-9 w-9 translate-y-1 items-center justify-center bg-copper-400 text-ink-950 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:opacity-100"
                >
                  <Expand size={16} />
                </span>
                <span className="absolute inset-x-0 bottom-0 p-5">
                  <span className="block text-[0.7rem] font-semibold tracking-[0.18em] text-copper-300 uppercase">
                    {item.category}
                  </span>
                  <span className={`mt-1 block font-display text-white ${i === 0 ? "text-2xl sm:text-3xl" : "text-lg"}`}>
                    {item.title}
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ul>

        {beforeAfterPairs.length > 0 && (
          <div className="mt-20">
            <h3 className="font-display text-3xl font-medium text-white">Before &amp; after</h3>
            <div className="mt-8 grid gap-8 lg:grid-cols-2">
              {beforeAfterPairs.map((pair) => (
                <BeforeAfter key={pair.title} pair={pair} />
              ))}
            </div>
          </div>
        )}
      </div>

      <dialog
        ref={dialogRef}
        aria-label={current ? `${current.title}, image ${index! + 1} of ${count}` : "Image viewer"}
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-ink-950/95 p-0 text-white backdrop:bg-ink-950/80 backdrop:backdrop-blur-sm"
      >
        {current && (
          <div
            className="flex h-full flex-col"
            onClick={(e) => {
              if (e.target === e.currentTarget) close();
            }}
          >
            <div className="flex items-center justify-between px-4 py-4 sm:px-8">
              <p className="text-sm text-white/70 tabular-nums">
                {index! + 1} / {count}
              </p>
              <button
                type="button"
                onClick={close}
                autoFocus
                aria-label="Close image viewer"
                className="flex h-11 w-11 items-center justify-center border border-white/20 transition-colors hover:border-white/60"
              >
                <X size={20} aria-hidden="true" />
              </button>
            </div>

            <div
              className="relative flex min-h-0 flex-1 items-center justify-center px-4 sm:px-20"
              onClick={(e) => {
                if (e.target === e.currentTarget) close();
              }}
            >
              <Image
                key={current.src}
                src={current.src}
                alt={current.alt}
                width={current.width}
                height={current.height}
                sizes="100vw"
                className="max-h-full w-auto max-w-full object-contain"
              />
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label="Previous image"
                className="absolute left-2 flex h-12 w-12 items-center justify-center bg-ink-950/70 transition-colors hover:bg-copper-400 hover:text-ink-950 sm:left-6"
              >
                <ChevronLeft size={22} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                aria-label="Next image"
                className="absolute right-2 flex h-12 w-12 items-center justify-center bg-ink-950/70 transition-colors hover:bg-copper-400 hover:text-ink-950 sm:right-6"
              >
                <ChevronRight size={22} aria-hidden="true" />
              </button>
            </div>

            <div className="px-4 py-5 text-center sm:px-8">
              <p className="font-display text-xl">{current.title}</p>
              <p className="mt-1 text-sm text-white/60">
                {current.category}
                {current.illustrative ? " · Illustrative photograph, not a project by Darren Ellaway Roofing" : ""}
              </p>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
