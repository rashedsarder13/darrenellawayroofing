/**
 * Customer reviews shown on the site.
 *
 * Only add reviews copied word for word from the business's MyBuilder
 * profile: https://www.mybuilder.com/profile/darren_ellaway_roofing
 *
 * Keep the reviewer's name exactly as MyBuilder displays it, and keep the
 * job title and date. Never paraphrase, combine or invent reviews.
 *
 * While this list is empty the Reviews section shows the verified MyBuilder
 * rating and links visitors to read every review on MyBuilder.
 */
export type Review = {
  /** Review text, verbatim. */
  quote: string;
  /** Reviewer name exactly as shown on MyBuilder. */
  reviewer: string;
  /** Job title as shown on MyBuilder, e.g. "Roof repair". */
  job?: string;
  /** Date as shown on MyBuilder, e.g. "March 2025". */
  date?: string;
  source: "MyBuilder";
};

export const reviews: Review[] = [];
