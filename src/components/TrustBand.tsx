import { ArrowUpRight, BadgeCheck, FileText, MapPin } from "lucide-react";
import { business } from "@/data/site";
import { Stars } from "@/components/ui/Stars";

const points = [
  {
    icon: FileText,
    title: "Free quotations",
    body: "Tell us about the job and we'll give you a clear, no-obligation quote.",
  },
  {
    icon: MapPin,
    title: "Based in Cardiff",
    body: "A local roofer for homes across Cardiff and the surrounding areas.",
  },
  {
    icon: BadgeCheck,
    title: "A registered limited company",
    body: `Trading as ${business.legalName}.`,
  },
];

/** Reputation band shown straight after the hero. */
export function TrustBand() {
  const { rating } = business;
  return (
    <section aria-labelledby="trust-title" className="relative bg-ink-950 text-white">
      <h2 id="trust-title" className="sr-only">
        Our reputation
      </h2>
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16 lg:py-20">
        <div className="flex flex-col justify-center lg:border-r lg:border-white/10 lg:pr-16">
          <div className="flex items-end gap-4">
            <p className="font-display text-[5.5rem] leading-[0.8] font-medium tracking-tight text-white sm:text-[7rem]">
              {rating.value}
            </p>
            <div className="pb-1">
              <Stars value={rating.value} size={20} emptyClassName="text-white/20" />
              <p className="mt-2 text-sm text-ink-300">out of {rating.best}</p>
            </div>
          </div>
          <p className="mt-6 max-w-sm text-lg leading-relaxed text-white/85">
            Average customer rating from{" "}
            <strong className="font-semibold text-white">{rating.count} reviews</strong> on{" "}
            {rating.source}.
          </p>
          <a
            href={business.links.myBuilder}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-6 inline-flex w-fit items-center gap-2 text-sm font-semibold text-copper-300 hover:text-copper-200"
          >
            <span className="link-underline">View our MyBuilder profile</span>
            <ArrowUpRight
              size={15}
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </div>

        <ul className="grid gap-px self-center overflow-hidden bg-white/10 sm:grid-cols-3">
          {points.map(({ icon: Icon, title, body }) => (
            <li key={title} className="bg-ink-950 p-6 sm:p-7">
              <Icon size={22} strokeWidth={1.5} aria-hidden="true" className="text-copper-400" />
              <h3 className="mt-5 font-display text-xl font-medium text-white">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-300">{body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
