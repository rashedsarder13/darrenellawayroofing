import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { business, navItems, services } from "@/data/site";
import { Logo } from "@/components/ui/Logo";

async function currentYear() {
  "use cache";
  return new Date().getFullYear();
}

export async function Footer() {
  const year = await currentYear();
  const external = [
    { label: "Facebook", href: business.links.facebook },
    { label: "MyBuilder profile", href: business.links.myBuilder },
  ];

  return (
    <footer className="bg-ink-950 text-ink-300">
      <div className="mx-auto max-w-7xl px-5 pt-20 pb-28 sm:px-8 lg:pb-12">
        <div className="grid gap-12 border-b border-white/10 pb-14 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.2fr_1.2fr]">
          <div>
            <Logo />
            <p className="mt-6 max-w-xs text-sm leading-relaxed">
              A Cardiff roofing company providing new roofs, roof repairs, lead work, fascias and
              guttering, and single-ply flat roofing for homeowners across Cardiff and the
              surrounding areas.
            </p>
            <Link href="/#contact" className="btn-primary mt-8 px-5! py-3!">
              Get a Free Quote
            </Link>
          </div>

          <nav aria-label="Footer">
            <h2 className="text-xs font-semibold tracking-[0.2em] text-white uppercase">Explore</h2>
            <ul className="mt-5 space-y-3 text-sm">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link href={`/${item.href}`} className="link-underline hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-xs font-semibold tracking-[0.2em] text-white uppercase">Services</h2>
            <ul className="mt-5 space-y-3 text-sm">
              {services.map((s) => (
                <li key={s.id}>
                  <Link href="/#services" className="link-underline hover:text-white">
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-semibold tracking-[0.2em] text-white uppercase">Get in touch</h2>
            <ul className="mt-5 space-y-3 text-sm">
              {external.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1.5 hover:text-white"
                  >
                    <span className="link-underline">{l.label}</span>
                    <ArrowUpRight size={13} aria-hidden="true" className="opacity-60 group-hover:opacity-100" />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </li>
              ))}
              <li>
                <Link href="/#contact" className="link-underline hover:text-white">
                  Request a free quote online
                </Link>
              </li>
            </ul>
            <p className="mt-6 text-sm leading-relaxed">
              Covering {business.serviceArea}.
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-3 pt-8 text-xs text-ink-400 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {business.legalName}. All rights reserved.
          </p>
          <p>
            <Link href="/credits" className="link-underline hover:text-white">
              Image credits
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
