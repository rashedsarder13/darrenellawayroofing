# Darren Ellaway Roofing: website

A one-page marketing site for Darren Ellaway Roofing, a roofing company in Cardiff. It is built with Next.js 16 (App Router), TypeScript, Tailwind CSS v4 and Lucide icons.

## Running it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start   # production build
npm run lint
```

Copy `.env.example` to `.env.local` and set:

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | The live domain. Used for canonical links, Open Graph tags, `sitemap.xml` and `robots.txt`. |
| `NEXT_PUBLIC_CONTACT_ENDPOINT` | Optional form backend that accepts a JSON POST, such as a Formspree form URL. While it is unset, the quote form validates input but sends nothing, and it tells the visitor so. |

## Where the content lives

| File | What it holds |
| --- | --- |
| `src/data/site.ts` | Verified business facts, navigation and the five services |
| `src/data/reviews.ts` | Customer reviews. **Empty until real MyBuilder reviews are added, word for word.** |
| `src/data/gallery.ts` | Gallery images and before-and-after pairs |
| `src/data/credits.ts` | Attribution for licensed photography, shown at `/credits` |

## Content rules

Only verified details are published:

- The business name and limited company name
- Cardiff as the location
- The 4.9/5 MyBuilder rating from 46 reviews
- Free quotations
- The five advertised services

**Not on the site, because nobody has confirmed them yet:**

- A phone number, email address or street address
- Years trading, qualifications, guarantees or team size
- Any review text

Visitors are sent to Facebook and MyBuilder to make contact.

### Adding real reviews

Copy reviews **word for word** from the [MyBuilder profile](https://www.mybuilder.com/profile/darren_ellaway_roofing) into `src/data/reviews.ts`. Use the reviewer's name, job title and date exactly as MyBuilder shows them. Once that list has entries, the Reviews section switches automatically to a grid of review cards.

### Adding genuine project photos

1. Put the photos in `public/images/projects/`.
2. Add each one to `galleryItems` with `illustrative: false`.
3. Remove the stock entries.

Once every item is genuine, the gallery heading changes to "Recent Roofing Projects" and the "Illustrative" labels disappear. Matching before-and-after photos of the same job go in `beforeAfterPairs`, and a comparison slider then appears automatically.

### Photography

The current images are licensed from Wikimedia Commons. They are CC0, public domain, CC BY or CC BY-SA. Every image is labelled as illustrative and none is presented as the business's own work. The CC BY and CC BY-SA licences require the `/credits` page and its footer link to stay published while those images are used.
