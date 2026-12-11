import Image from "next/image";
import { ArrowRight } from "lucide-react";

export function CtaBanner() {
  return (
    <section aria-labelledby="cta-title" className="relative isolate overflow-hidden bg-ink-950">
      <Image
        src="/images/cta-slate-texture.jpg"
        alt=""
        fill
        sizes="100vw"
        className="-z-20 object-cover"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-ink-950/80" />
      <div
        aria-hidden="true"
        className="absolute inset-y-0 left-0 -z-10 w-full bg-[linear-gradient(90deg,rgba(10,16,23,0.9),transparent_75%)]"
      />

      <div className="mx-auto flex max-w-7xl flex-col items-start gap-10 px-5 py-24 sm:px-8 sm:py-28 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <p className="eyebrow text-copper-300">Free, no-obligation quotes</p>
          <h2
            id="cta-title"
            className="mt-5 font-display text-5xl leading-[1.02] font-medium tracking-tight text-white sm:text-6xl"
          >
            Need a Roofer in Cardiff?
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/80">
            Whether you&apos;re planning a new roof or need help with a repair, get in touch to
            discuss your project.
          </p>
        </div>
        <a href="#contact" className="btn-primary group shrink-0 px-8! py-4! text-base">
          Request Your Free Quote
          <ArrowRight size={18} aria-hidden="true" className="transition-transform group-hover:translate-x-0.5" />
        </a>
      </div>
    </section>
  );
}
