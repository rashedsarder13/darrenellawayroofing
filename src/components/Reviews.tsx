import { ArrowUpRight, Quote } from "lucide-react";
import { business } from "@/data/site";
import { reviews } from "@/data/reviews";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Stars } from "@/components/ui/Stars";

export function Reviews() {
  const { rating, links } = business;
  const hasReviews = reviews.length > 0;

  return (
    <section id="reviews" aria-labelledby="reviews-title" className="relative bg-sand-100 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
          <div>
            <SectionHeading
              id="reviews-title"
              eyebrow="Customer reviews"
              title="Rated 4.9 out of 5 by customers on MyBuilder"
              intro={
                hasReviews
                  ? "A selection of reviews left by customers on MyBuilder."
                  : "Our reviews are written by customers on MyBuilder. We'd rather you read them in full, in the place they were left."
              }
            />
            <a
              href={links.myBuilder}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost-dark group mt-10"
            >
              Read More Reviews on MyBuilder
              <ArrowUpRight
                size={15}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </div>

          {hasReviews ? (
            <ul className="grid gap-5 sm:grid-cols-2">
              {reviews.map((r, i) => (
                <li
                  key={`${r.reviewer}-${i}`}
                  className={`flex flex-col border border-sand-300 bg-white p-7 ${i === 0 ? "sm:col-span-2" : ""}`}
                >
                  <figure className="flex h-full flex-col">
                    <Quote size={26} aria-hidden="true" className="text-copper-500" />
                    <blockquote
                      className={`mt-4 flex-1 leading-relaxed text-ink-700 ${i === 0 ? "font-display text-2xl text-ink-900" : ""}`}
                    >
                      <p>{r.quote}</p>
                    </blockquote>
                    <figcaption className="mt-6 border-t border-sand-200 pt-4 text-sm">
                      <span className="font-semibold text-ink-900">{r.reviewer}</span>
                      <span className="block text-ink-500">
                        {[r.job, r.date, `via ${r.source}`].filter(Boolean).join(" · ")}
                      </span>
                    </figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          ) : (
            <a
              href={links.myBuilder}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative block overflow-hidden bg-ink-900 p-8 text-white sm:p-12"
            >
              <span
                aria-hidden="true"
                className="absolute -top-16 -right-16 h-64 w-64 rounded-full border border-copper-400/20"
              />
              <span
                aria-hidden="true"
                className="absolute -top-4 -right-4 h-40 w-40 rounded-full border border-copper-400/15"
              />
              <span className="flex flex-wrap items-center justify-between gap-4">
                <span className="text-xs font-semibold tracking-[0.2em] text-copper-300 uppercase">
                  Customer rating · {rating.source}
                </span>
                <ArrowUpRight
                  size={22}
                  aria-hidden="true"
                  className="text-white/50 transition-all duration-500 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-copper-300"
                />
              </span>

              <span className="mt-10 flex flex-wrap items-end gap-x-6 gap-y-3">
                <span className="font-display text-8xl leading-[0.8] font-medium tracking-tight">
                  {rating.value}
                </span>
                <span className="pb-1">
                  <Stars value={rating.value} size={22} emptyClassName="text-white/20" />
                  <span className="mt-2 block text-sm text-ink-300">
                    Average from {rating.count} customer reviews
                  </span>
                </span>
              </span>

              <span className="mt-10 block max-w-md border-t border-white/10 pt-8 leading-relaxed text-white/80">
                Read our customers&apos; ratings and comments in full, in their own words, on our
                MyBuilder profile.
              </span>

              <span className="mt-10 inline-flex items-center gap-2 font-semibold text-copper-300">
                <span className="link-underline">Read all {rating.count} reviews on MyBuilder</span>
              </span>
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
