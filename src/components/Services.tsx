"use client";

import Image from "next/image";
import { useId, useState } from "react";
import { ArrowRight, Check, Plus } from "lucide-react";
import { services, type Service } from "@/data/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { requestQuote } from "@/lib/quote";

// Bento layout: two feature cards, then three.
const spans = ["lg:col-span-3", "lg:col-span-3", "lg:col-span-2", "lg:col-span-2", "lg:col-span-2"];

export function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="bg-sand-50 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            id="services-title"
            eyebrow="Roofing services"
            title="Roofing services, done properly"
            intro="Pitched or flat, a full re-roof or a single slipped slate: five core services for homeowners across Cardiff, each carried out with the same care."
          />
          <a href="#contact" className="btn-ghost-dark w-fit shrink-0">
            Get a Free Quote
          </a>
        </div>

        <ul className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-6">
          {services.map((service, i) => (
            <li
              key={service.id}
              className={`${spans[i]} ${i === services.length - 1 ? "sm:col-span-2 lg:col-span-2" : ""}`}
            >
              <ServiceCard service={service} index={i} large={i < 2} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function ServiceCard({ service, index, large }: { service: Service; index: number; large: boolean }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-sm border border-sand-200 bg-white shadow-[0_1px_0_rgba(15,23,32,0.04)] transition-[box-shadow,border-color] duration-500 hover:border-sand-300 hover:shadow-[0_24px_48px_-24px_rgba(15,23,32,0.35)]">
      <div className={`relative overflow-hidden bg-ink-800 ${large ? "aspect-[16/10]" : "aspect-[4/3]"}`}>
        <Image
          src={service.image.src}
          alt={service.image.alt}
          fill
          sizes={large ? "(min-width: 1024px) 600px, (min-width: 640px) 50vw, 100vw" : "(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"}
          className="object-cover transition-transform duration-[1.2s] ease-out-soft group-hover:scale-[1.04]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-ink-950/55 via-transparent to-transparent"
        />
        <span className="absolute top-4 left-4 bg-ink-950/80 px-2.5 py-1 font-display text-sm text-copper-300 backdrop-blur-sm">
          0{index + 1}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6 sm:p-8">
        <h3 className={`font-display font-medium tracking-tight text-ink-900 ${large ? "text-3xl" : "text-2xl"}`}>
          {service.title}
        </h3>
        <p className="mt-3 leading-relaxed text-ink-600">{service.summary}</p>

        <div
          id={panelId}
          hidden={!open}
          className="mt-6 border-t border-sand-200 pt-6"
        >
          <p className="text-xs font-semibold tracking-[0.18em] text-ink-500 uppercase">
            What&apos;s typically involved
          </p>
          <ul className="mt-4 space-y-2.5">
            {service.details.map((d) => (
              <li key={d} className="flex gap-3 text-sm leading-relaxed text-ink-700">
                <Check size={16} aria-hidden="true" className="mt-0.5 shrink-0 text-copper-600" />
                {d}
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={() => requestQuote(service.id)}
            className="group/q mt-6 inline-flex items-center gap-2 text-sm font-semibold text-copper-700 hover:text-copper-600"
          >
            <span className="link-underline">Ask for a quote for this</span>
            <ArrowRight size={15} aria-hidden="true" className="transition-transform group-hover/q:translate-x-0.5" />
          </button>
        </div>

        <div className="mt-auto pt-6">
          <button
            type="button"
            aria-expanded={open}
            aria-controls={panelId}
            onClick={() => setOpen((v) => !v)}
            className="inline-flex items-center gap-2.5 text-sm font-semibold text-ink-900"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-ink-900/15 transition-colors duration-300 group-hover:border-copper-500 group-hover:bg-copper-400">
              <Plus
                size={15}
                aria-hidden="true"
                className={`transition-transform duration-300 ${open ? "rotate-45" : ""}`}
              />
            </span>
            {open ? "Show less" : "Learn more"}
            <span className="sr-only"> about {service.title}</span>
          </button>
        </div>
      </div>
    </article>
  );
}
