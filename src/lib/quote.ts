import type { ServiceId } from "@/data/site";

export const QUOTE_EVENT = "der:request-quote";

export type QuoteEventDetail = { service?: ServiceId };

/**
 * Scrolls to the quote form and, if given, preselects a service.
 * Used by "Learn more" panels so visitors don't have to pick the service twice.
 */
export function requestQuote(service?: ServiceId) {
  window.dispatchEvent(new CustomEvent<QuoteEventDetail>(QUOTE_EVENT, { detail: { service } }));
  const section = document.getElementById("contact");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  section?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
  window.setTimeout(
    () => document.getElementById("quote-name")?.focus({ preventScroll: true }),
    reduceMotion ? 0 : 650,
  );
}
