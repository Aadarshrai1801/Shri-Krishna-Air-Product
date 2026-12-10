# Shri Krishna Air Products — website

Next.js 16 + TypeScript + Tailwind CSS v4.

## Run locally
```
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
```

## Editing content (no coding needed beyond these files)
| What | File |
|---|---|
| Phone, WhatsApp, email, address, hours, map, GSTIN | `src/data/site.ts` (search for `TODO`) |
| Product catalogue | `src/data/products.ts` |
| Services and the "how we work" steps | `src/data/services.ts` |
| Work catalogue (past jobs) | `src/data/projects.ts` |
| Category names and descriptions | `src/data/categories.ts` |
| About page text | `src/app/about/page.tsx` |

**Site photos (banners, sections, services, industries, product and project stock photos):** all listed in `src/data/media.ts`. They are free Unsplash stock photos, downloaded into `public/images/site/` so the site serves them itself. To swap one for another Unsplash photo, change its id in `media.ts` and run `npm run photos` (downloads it, resizes it to 1920 px WebP and makes its blur preview). To use your own photo, put it in `public/images/site/` and replace that entry with `{ src: "/images/site/<file>.jpg", alt: "..." }`; export it about 1920 px wide.

**Home page text:** `src/data/home.ts`. **Industries:** `src/data/industries.ts`.

**Photos:** put product photos in `public/images/products/` and set `image: "/images/products/<file>.jpg"` on the product. Put job photos in `public/images/projects/` and list them in that project's `images: [...]`. Until then, a stock photo from `productPhoto` in `src/data/media.ts` is shown (labelled "Representative image" on the product page); projects without photos use a stock cover from `projectPhoto` in the same file.

The sample projects show a yellow **Sample** badge. Replace them with real jobs and remove `sample: true`.

## Enquiry form
1. Get a free access key at https://web3forms.com (enter the email that should receive enquiries).
2. Copy `.env.local.example` to `.env.local` and set `NEXT_PUBLIC_WEB3FORMS_KEY`.
3. On Vercel, add the same variable under Project → Settings → Environment Variables.

Without a key, the form opens WhatsApp with the enquiry pre-filled instead.

## Deploy
Push to GitHub and import the repo on https://vercel.com (free). Set `NEXT_PUBLIC_SITE_URL` to the final domain so the sitemap and SEO tags use it.
