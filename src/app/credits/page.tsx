import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { imageCredits } from "@/data/credits";

export const metadata: Metadata = {
  title: "Image Credits",
  description: "Credits and licences for the photography used on this website.",
  alternates: { canonical: "/credits" },
  robots: { index: false, follow: true },
};

export default function CreditsPage() {
  return (
    <>
      <Header solid />
      <main id="main" className="bg-sand-50 pt-36 pb-24 sm:pt-44">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <Link href="/" className="inline-flex items-center gap-2 text-sm font-semibold text-copper-700 hover:text-copper-600">
            <ArrowLeft size={15} aria-hidden="true" />
            Back to home
          </Link>
          <h1 className="mt-6 font-display text-5xl font-medium tracking-tight text-ink-900">
            Image credits
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-600">
            Photography on this website is licensed from Wikimedia Commons and is used to illustrate
            the types of roofing work we carry out. These images are not photographs of our own
            projects. Each is credited below under the terms of its licence.
          </p>

          <ul className="mt-14 divide-y divide-sand-200 border-y border-sand-200">
            {imageCredits.map((c) => (
              <li key={c.file} className="flex gap-5 py-5">
                <div className="relative h-16 w-24 shrink-0 overflow-hidden bg-ink-800">
                  <Image src={c.file} alt="" fill sizes="96px" className="object-cover" />
                </div>
                <div className="min-w-0 text-sm">
                  <p className="font-semibold text-ink-900">{c.title}</p>
                  <p className="mt-1 text-ink-600">
                    By {c.author} ·{" "}
                    {c.licenseUrl ? (
                      <a href={c.licenseUrl} target="_blank" rel="noopener noreferrer license" className="underline underline-offset-2 hover:text-ink-900">
                        {c.license}
                      </a>
                    ) : (
                      c.license
                    )}{" "}
                    · Resized from the original
                  </p>
                  <a
                    href={c.source}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex items-center gap-1 text-copper-700 hover:text-copper-600"
                  >
                    View on Wikimedia Commons
                    <ArrowUpRight size={13} aria-hidden="true" />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </main>
      <Footer />
    </>
  );
}
