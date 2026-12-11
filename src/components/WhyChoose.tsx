import { Hammer, MessagesSquare, Ruler, ThumbsUp } from "lucide-react";
import { business } from "@/data/site";
import { SectionHeading } from "@/components/ui/SectionHeading";

const features = [
  {
    icon: Hammer,
    title: "Quality Workmanship",
    body: "A roof only lasts when every course, flashing and fixing is done right. That's the standard we hold ourselves to, on big jobs and small ones.",
  },
  {
    icon: MessagesSquare,
    title: "Reliable Communication",
    body: "Clear quotes, straight answers and a heads-up on when we'll be with you, so you always know where your job stands.",
  },
  {
    icon: Ruler,
    title: "Attention to Detail",
    body: "From lead flashings to the last ridge tile, it's the details that keep a roof watertight. We don't rush them.",
  },
  {
    icon: ThumbsUp,
    title: "Customer Satisfaction",
    body: `Our ${business.rating.value}/5 rating on MyBuilder comes from customers who took the time to tell others. We'd like you to be the next.`,
  },
];

export function WhyChoose() {
  return (
    <section aria-labelledby="why-title" className="bg-sand-50 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          id="why-title"
          eyebrow="Why choose us"
          title="Why Choose Darren Ellaway Roofing?"
          align="center"
        />
        <ul className="mt-16 grid border-t border-sand-300 sm:grid-cols-2 lg:grid-cols-4">
          {features.map(({ icon: Icon, title, body }, i) => (
            <li
              key={title}
              className={`group relative border-b border-sand-300 px-2 py-10 sm:px-8 ${
                i % 2 === 1 ? "sm:border-l" : ""
              } ${i > 0 ? "lg:border-l" : ""}`}
            >
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-copper-500 transition-transform duration-700 ease-out-soft group-hover:scale-x-100"
              />
              <div className="flex items-center justify-between">
                <span className="flex h-12 w-12 items-center justify-center rounded-full border border-copper-500/40 text-copper-700 transition-colors duration-500 group-hover:bg-ink-900 group-hover:text-copper-300">
                  <Icon size={20} strokeWidth={1.6} aria-hidden="true" />
                </span>
                <span className="font-display text-sm text-ink-400">0{i + 1}</span>
              </div>
              <h3 className="mt-8 font-display text-2xl font-medium tracking-tight text-ink-900">
                {title}
              </h3>
              <p className="mt-3 leading-relaxed text-ink-600">{body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
