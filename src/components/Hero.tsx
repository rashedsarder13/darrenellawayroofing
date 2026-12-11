import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { business, services } from "@/data/site";
import { Stars } from "@/components/ui/Stars";

export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-ink-950"
    >
      <Image
        src="/images/hero-welsh-slate-roofs.jpg"
        alt="Slate roofs on rows of Welsh terraced houses"
        fill
        preload
        fetchPriority="high"
        sizes="100vw"
        className="-z-20 animate-hero-zoom object-cover object-[60%_center]"
      />
      {/* Overlays keep text readable over the photograph. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(100deg,rgba(10,16,23,0.96)_0%,rgba(10,16,23,0.86)_38%,rgba(10,16,23,0.45)_68%,rgba(10,16,23,0.25)_100%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 -z-10 h-1/3 bg-gradient-to-t from-ink-950 to-transparent"
      />

      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-5 pt-32 pb-16 sm:px-8 lg:pt-36">
        <div className="max-w-3xl">
          <p className="eyebrow animate-hero-rise text-copper-300">
            Roofing contractor · {business.location}
          </p>

          <h1
            id="hero-title"
            className="mt-6 animate-hero-rise font-display text-[2.75rem] leading-[1.02] font-medium tracking-tight text-white [animation-delay:120ms] sm:text-6xl lg:text-7xl"
          >
            Quality Roofing.
            <br />
            Reliable Service.
            <br />
            <span className="text-copper-300 italic">Lasting Results.</span>
          </h1>

          <p className="mt-7 max-w-xl animate-hero-rise text-lg leading-relaxed text-pretty text-white/80 [animation-delay:240ms] sm:text-xl">
            From roof repairs and new installations to flat roofing and lead work, Darren Ellaway
            Roofing provides professional roofing solutions for homeowners across Cardiff and the
            surrounding areas.
          </p>

          <div className="mt-10 flex animate-hero-rise flex-col gap-3 [animation-delay:360ms] sm:flex-row sm:items-center">
            <a href="#contact" className="btn-primary group">
              Get a Free Roofing Quote
              <ArrowRight
                size={16}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-0.5"
              />
            </a>
            <a href="#services" className="btn-ghost-light">
              Explore Our Services
            </a>
          </div>

          <a
            href={business.links.myBuilder}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-10 inline-flex animate-hero-rise items-center gap-3 border-l-2 border-copper-400 py-1 pl-4 text-sm text-white/85 [animation-delay:480ms] hover:text-white"
          >
            <Stars value={business.rating.value} size={15} emptyClassName="text-white/25" />
            <span>
              Rated <strong className="font-semibold text-white">{business.rating.value}/5</strong> by
              customers on <span className="link-underline">MyBuilder</span>
            </span>
            <ArrowUpRight size={14} aria-hidden="true" className="opacity-60 group-hover:opacity-100" />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </div>
      </div>

      <div className="relative border-t border-white/10">
        <ul
          aria-label="Services"
          className="mx-auto flex max-w-7xl flex-wrap gap-x-8 gap-y-2 px-5 py-5 text-xs font-medium tracking-[0.16em] text-white/55 uppercase sm:px-8"
        >
          {services.map((s) => (
            <li key={s.id} className="flex items-center gap-8">
              {s.shortTitle}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
