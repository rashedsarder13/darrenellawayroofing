import { ArrowUpRight, MapPin, MessageCircle, ClipboardList } from "lucide-react";
import { business } from "@/data/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ContactForm } from "@/components/ContactForm";

const channels = [
  {
    icon: MessageCircle,
    label: "Message us on Facebook",
    detail: "facebook.com/darrenellawayroofing",
    href: business.links.facebook,
  },
  {
    icon: ClipboardList,
    label: "Find us on MyBuilder",
    detail: `${business.rating.value}/5 from ${business.rating.count} reviews`,
    href: business.links.myBuilder,
  },
];

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="bg-sand-50 py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
        <div>
          <SectionHeading
            id="contact-title"
            eyebrow="Contact"
            title="Request a Free Quote"
            intro="Tell us a little about your roof and what you need doing. We'll come back to you to talk it through and arrange a free quotation."
          />

          <ul className="mt-10 space-y-3">
            {channels.map(({ icon: Icon, label, detail, href }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 border border-sand-200 bg-white p-5 transition-colors duration-300 hover:border-ink-900"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center bg-ink-900 text-copper-300 transition-colors duration-300 group-hover:bg-copper-400 group-hover:text-ink-950">
                    <Icon size={19} strokeWidth={1.7} aria-hidden="true" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-semibold text-ink-900">{label}</span>
                    <span className="block truncate text-sm text-ink-500">{detail}</span>
                  </span>
                  <ArrowUpRight
                    size={18}
                    aria-hidden="true"
                    className="shrink-0 text-ink-400 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink-900"
                  />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex gap-4 border-t border-sand-200 pt-8">
            <MapPin size={20} strokeWidth={1.7} aria-hidden="true" className="mt-0.5 shrink-0 text-copper-600" />
            <div>
              <p className="font-semibold text-ink-900">Areas covered</p>
              <p className="mt-1 text-ink-600">
                {business.location} and the surrounding areas
              </p>
            </div>
          </div>
        </div>

        <ContactForm />
      </div>
    </section>
  );
}
