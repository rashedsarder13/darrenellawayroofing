/**
 * Verified business facts only.
 *
 * Everything here has been checked against the business's MyBuilder profile
 * or its Facebook page. Do not add a phone number, email address, street
 * address, trading history, accreditations or team size until the business
 * has confirmed them.
 */
export const business = {
  name: "Darren Ellaway Roofing",
  legalName: "Darren Ellaway Roofing Limited",
  location: "Cardiff",
  region: "Wales",
  serviceArea: "Cardiff and the surrounding areas",
  rating: {
    value: 4.9,
    best: 5,
    count: 46,
    source: "MyBuilder",
  },
  freeQuotes: true,
  links: {
    facebook: "https://www.facebook.com/darrenellawayroofing/",
    myBuilder: "https://www.mybuilder.com/profile/darren_ellaway_roofing",
  },
} as const;

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ?? "http://localhost:3000";

export const navItems = [
  { label: "Home", href: "#top" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Our Work", href: "#work" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
] as const;

export type ServiceId = "new-roofs" | "roof-repairs" | "lead-work" | "fascias-guttering" | "flat-roofing";

export type Service = {
  id: ServiceId;
  title: string;
  shortTitle: string;
  summary: string;
  details: string[];
  image: { src: string; alt: string };
};

export const services: Service[] = [
  {
    id: "new-roofs",
    title: "New Roof Installations",
    shortTitle: "New roof",
    summary:
      "Complete re-roofs and new roof coverings in slate or tile, planned carefully and finished neatly from eaves to ridge.",
    details: [
      "Stripping and safe removal of the old roof covering",
      "Checking the roof timbers before anything new goes on",
      "New breathable underlay, battens and slates or tiles",
      "Ridges, hips and verges finished to a clean line",
    ],
    image: {
      src: "/images/service-new-roof.jpg",
      alt: "A roofer laying new natural slates on a pitched roof",
    },
  },
  {
    id: "roof-repairs",
    title: "Roof Repairs",
    shortTitle: "Roof repair",
    summary:
      "Leaks, slipped or broken slates and tiles, and storm damage, tracked down at the source and put right properly.",
    details: [
      "Finding the real cause of a leak, not just the drip",
      "Replacing slipped, cracked or missing slates and tiles",
      "Ridge and hip tile repairs",
      "Repairs after wind and storm damage",
    ],
    image: {
      src: "/images/service-roof-repairs.jpg",
      alt: "A slater sitting on a roof, dressing slates by hand during a repair",
    },
  },
  {
    id: "lead-work",
    title: "Lead Work",
    shortTitle: "Lead work",
    summary:
      "Lead flashings to chimneys and abutments: the details that keep water out where the roof meets brickwork.",
    details: [
      "Chimney flashings, including step and cover flashings",
      "Abutment flashings where a roof meets a wall",
      "Replacing tired, split or missing leadwork",
      "Lead dressed neatly to suit the roof covering",
    ],
    image: {
      src: "/images/service-lead-work.jpg",
      alt: "Stepped lead flashing dressed around the base of a brick chimney stack",
    },
  },
  {
    id: "fascias-guttering",
    title: "Fascias & Guttering",
    shortTitle: "Fascias & guttering",
    summary:
      "PVC fascias and guttering that tidy the roofline and carry rainwater away from your walls as they should.",
    details: [
      "Replacing worn or rotten timber fascias with PVC",
      "New guttering and downpipes",
      "Fixing leaking joints and sagging gutter runs",
      "A clean, low-maintenance finish to the roofline",
    ],
    image: {
      src: "/images/service-guttering.jpg",
      alt: "Close-up of a black PVC downpipe junction fixed to a brick wall",
    },
  },
  {
    id: "flat-roofing",
    title: "Flat Roofing – Single-Ply Membrane",
    shortTitle: "Flat roofing",
    summary:
      "Single-ply membrane flat roofs for extensions, garages and dormers: a seamless, watertight finish without the mess of hot works.",
    details: [
      "Single-ply membrane coverings for flat roofs",
      "Suitable for extensions, garages, porches and dormers",
      "Neat trims and upstands at edges and walls",
      "Replacement of failed felt flat roofs",
    ],
    image: {
      src: "/images/service-flat-roof.jpg",
      alt: "A finished single-ply rubber membrane flat roof with neat edge trims",
    },
  },
];
