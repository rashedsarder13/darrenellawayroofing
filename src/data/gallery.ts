/**
 * Gallery content.
 *
 * `illustrative: true` marks licensed stock photography. Those images are
 * labelled on the site as illustrative and are never described as the
 * business's own work.
 *
 * To show genuine project photos, add the files to /public/images/projects
 * and list them with `illustrative: false`. Once every item is genuine, the
 * section switches to the "Recent Roofing Projects" heading and drops the
 * illustrative notice.
 *
 * Before-and-after pairs must be genuine photos of the same job.
 */
export type GalleryItem = {
  src: string;
  alt: string;
  title: string;
  category: string;
  width: number;
  height: number;
  illustrative: boolean;
};

export type BeforeAfterPair = {
  title: string;
  before: { src: string; alt: string };
  after: { src: string; alt: string };
  width: number;
  height: number;
};

export const galleryItems: GalleryItem[] = [
  {
    src: "/images/gallery-welsh-slate-roofscape.jpg",
    alt: "Rows of Welsh slate roofs on terraced houses set against a wooded hillside",
    title: "Welsh slate terraces",
    category: "Pitched roofs",
    width: 1920,
    height: 1280,
    illustrative: true,
  },
  {
    src: "/images/gallery-slate-detail.jpg",
    alt: "Close detail of evenly laid natural slate courses",
    title: "Natural slate coursing",
    category: "New roofs",
    width: 1920,
    height: 1280,
    illustrative: true,
  },
  {
    src: "/images/gallery-flat-roof-membrane.jpg",
    alt: "A black membrane flat roof with formed edge details beside new roof timbers",
    title: "Membrane flat roof",
    category: "Flat roofing",
    width: 1920,
    height: 1440,
    illustrative: true,
  },
  {
    src: "/images/gallery-cardiff-terrace.jpg",
    alt: "A Cardiff terraced street with slate roofs and brick chimney stacks",
    title: "Terraced roofs, Cardiff",
    category: "Local homes",
    width: 1920,
    height: 1440,
    illustrative: true,
  },
  {
    src: "/images/gallery-tiled-dormer.jpg",
    alt: "A clay-tiled roof with a dormer window and lead cheeks",
    title: "Tiled roof with dormer",
    category: "Pitched roofs",
    width: 1920,
    height: 1440,
    illustrative: true,
  },
  {
    src: "/images/gallery-stacked-slate.jpg",
    alt: "Stacks of new natural roofing slates ready for fixing",
    title: "Slates ready for fixing",
    category: "Materials",
    width: 1920,
    height: 1280,
    illustrative: true,
  },
  {
    src: "/images/gallery-clay-tiles.jpg",
    alt: "Close-up of interlocking red clay roof tiles",
    title: "Interlocking clay tiles",
    category: "Tiled roofs",
    width: 1920,
    height: 1440,
    illustrative: true,
  },
];

/** Genuine before-and-after photos only. Empty until the business supplies them. */
export const beforeAfterPairs: BeforeAfterPair[] = [];
