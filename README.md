# La Mer — Women's Villa · lamervilla.in

Landing page for La Mer, built with Next.js 15 (App Router) as a fully static site.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static site is written to ./out
```

## Edit shop details

Everything lives in **`lib/site.ts`**: phone numbers, WhatsApp number and message, address, map pin, hours, Instagram, categories and SEO keywords.

To switch on the "Coming soon" cards, paste the link into `site.social`:

```ts
facebook: "https://facebook.com/…",
whatsappGroup: "https://chat.whatsapp.com/…",
googleReviews: "https://g.page/r/…/review",
```

Rebuild and redeploy. The card becomes clickable, and the Facebook link is also added to the Google structured data.

## Deploy to Vercel (free) with lamervilla.in

1. Push this folder to a GitHub repo.
2. Go to vercel.com → **Add New Project** → import the repo. Vercel detects Next.js on its own, so no settings are needed.
3. Open **Project → Settings → Domains** → add `lamervilla.in` and `www.lamervilla.in`.
4. At your domain registrar, add the DNS records Vercel shows. Usually that's an **A record `@` → 76.76.21.21** and a **CNAME `www` → cname.vercel-dns.com**.
5. HTTPS is set up automatically.

The site is a static export (`out/`), so Netlify, Cloudflare Pages or any static host works too.

## What's in it for SEO

- Title, description, keywords, canonical, Open Graph and Twitter cards (`app/layout.tsx`).
- `ClothingStore` JSON-LD with address, geo pin, opening hours, phones and social links. This is what Google uses for local results.
- Generated `sitemap.xml`, `robots.txt`, `manifest.webmanifest`, favicon, Apple touch icon and a 1200×630 share image (`/opengraph-image`).
- Geo meta tags, semantic HTML and a single H1. The font is self-hosted, the map is lazy-loaded and the JS is minimal, so it gets fast Core Web Vitals.

## After going live (important for local search)

1. **Google Search Console**: add `lamervilla.in`, verify it, and submit `https://lamervilla.in/sitemap.xml`.
2. **Google Business Profile**: once it's verified, set the website to `https://lamervilla.in`, then add the review link in `lib/site.ts`.
3. Put the site link in the Instagram bio and on the shop card's QR code.
4. Check the structured data at https://search.google.com/test/rich-results

## Structure

```
app/
  layout.tsx           metadata + JSON-LD
  page.tsx             all sections
  globals.css          brand tokens, motion, responsive
  icon.svg, apple-icon.tsx, opengraph-image.tsx
  robots.ts, sitemap.ts, manifest.ts
components/
  Client.tsx           loader, header, scroll reveal, open/closed badge, lazy map
  Icons.tsx
lib/site.ts            ← all shop content
public/logo.svg        brand-kit vector logo (recoloured with a CSS mask)
```

Brand colours from the kit: Navy `#1F2A44`, Powder blue `#A9C0DA` (accent only), Mist `#EEF3F8`, White. Font: Quicksand.
