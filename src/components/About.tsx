import Image from "next/image";
import { Check } from "lucide-react";
import { business } from "@/data/site";
import { SectionHeading } from "@/components/ui/SectionHeading";

const values = [
  "Professional workmanship",
  "Clear communication",
  "Attention to detail",
  "Reliable service",
  "Customer satisfaction",
];

const facts = [
  { label: "Company", value: business.legalName },
  { label: "Based in", value: `${business.location}, ${business.region}` },
  { label: "Quotations", value: "Free, no obligation" },
  { label: "MyBuilder rating", value: `${business.rating.value}/5 from ${business.rating.count} reviews` },
];

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="overflow-hidden bg-sand-100 py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-5 sm:px-8 lg:grid-cols-2 lg:gap-24">
        <figure className="relative order-last lg:order-first">
          <div
            aria-hidden="true"
            className="absolute -top-5 -left-5 hidden h-2/3 w-2/3 border border-copper-500/50 sm:block"
          />
          <div className="relative aspect-[4/5] overflow-hidden bg-ink-800 sm:aspect-[5/6]">
            <Image
              src="/images/about-cardiff-terraces.jpg"
              alt="A Cardiff street of bay-fronted terraced houses with slate roofs and chimney stacks"
              fill
              sizes="(min-width: 1024px) 560px, 100vw"
              className="object-cover object-[30%_center]"
            />
          </div>
          <div className="absolute -right-2 -bottom-8 max-w-[15rem] bg-ink-900 p-6 text-white shadow-2xl sm:-right-8">
            <p className="font-display text-4xl text-copper-300">
              {business.rating.value}
              <span className="text-xl text-white/60">/5</span>
            </p>
            <p className="mt-2 text-sm leading-snug text-white/80">
              From {business.rating.count} customer reviews on MyBuilder
            </p>
          </div>
          <figcaption className="mt-12 text-xs text-ink-500">
            Terraced homes in Cardiff. Illustrative photograph.
          </figcaption>
        </figure>

        <div>
          <SectionHeading
            id="about-title"
            eyebrow="About us"
            title="Roofing Expertise You Can Rely On"
          />
          <div className="mt-6 space-y-5 text-lg leading-relaxed text-ink-600">
            <p>
              Darren Ellaway Roofing is a Cardiff roofing company looking after homes across the city
              and the surrounding areas: from new roofs and flat roofing to lead work, fascias,
              guttering and repairs.
            </p>
            <p>
              A roof is one of the biggest investments in your home, so we keep things simple: a
              clear quote, honest advice about what your roof actually needs, and careful
              workmanship with every detail done right.
            </p>
          </div>

          <ul className="mt-10 grid gap-x-8 gap-y-4 sm:grid-cols-2">
            {values.map((v) => (
              <li key={v} className="flex items-center gap-3 font-medium text-ink-800">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-copper-400/20 text-copper-700">
                  <Check size={14} strokeWidth={2.5} aria-hidden="true" />
                </span>
                {v}
              </li>
            ))}
          </ul>

          <dl className="mt-12 grid grid-cols-2 border-t border-sand-300">
            {facts.map((f, i) => (
              <div
                key={f.label}
                className={`border-b border-sand-300 py-5 ${i % 2 === 0 ? "pr-4" : "border-l pl-5"}`}
              >
                <dt className="text-xs font-semibold tracking-[0.16em] text-ink-500 uppercase">
                  {f.label}
                </dt>
                <dd className="mt-1.5 text-[0.95rem] font-medium text-ink-900">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
