"use client";

import { useEffect, useState } from "react";
import { ArrowRight, MessageCircle } from "lucide-react";
import { business } from "@/data/site";

/**
 * Sticky quote bar on small screens. Appears once the hero has scrolled away
 * and hides while the contact form is on screen.
 */
export function MobileQuoteBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("top");
    const contact = document.getElementById("contact");
    if (!hero || !contact) return;
    let pastHero = false;
    let atContact = false;
    const sync = () => setVisible(pastHero && !atContact);

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.target === hero) pastHero = !entry.isIntersecting;
        if (entry.target === contact) atContact = entry.isIntersecting;
      }
      sync();
    });
    observer.observe(hero);
    observer.observe(contact);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-ink-950/95 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-md transition-transform duration-500 ease-out-soft lg:hidden ${
        visible ? "translate-y-0" : "pointer-events-none translate-y-full"
      }`}
      aria-hidden={!visible}
    >
      <div className="flex gap-3">
        <a
          href={business.links.facebook}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={visible ? 0 : -1}
          aria-label="Message us on Facebook (opens in a new tab)"
          className="flex h-12 w-12 shrink-0 items-center justify-center border border-white/20 text-white"
        >
          <MessageCircle size={20} aria-hidden="true" />
        </a>
        <a href="#contact" tabIndex={visible ? 0 : -1} className="btn-primary flex-1">
          Get a Free Quote
          <ArrowRight size={16} aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
