# ApexR7 Films — Website

Next.js site for ApexR7 Films (Mumbai). Dark cinematic design, Hinglish copy.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build check
```

## Editing content

**Almost everything lives in `src/content/site.ts`** — text, links, projects, founders, stats, photos.
Anything set to `null` or `""` is hidden on the site.

| To do this | Change this in `site.ts` |
|---|---|
| Turn on WhatsApp enquiries | `site.whatsapp = "919876543210"` (country code, digits only) |
| Add an email | `site.email = "hello@…"` |
| Add a new project | Add an entry at the **top** of `projects` (the first one is featured) with its `youtubeId` |
| Show the release countdown | `upcoming.releaseDate = "2027-03-01T00:00:00+05:30"` |
| Show the results row | Fill real numbers in `stats` (shown once two or more have values) |
| Founder photos | Put files in `public/team/`, set `photo: "/team/rahul.jpg"` |
| Behind-the-scenes photos | Put files in `public/bts/`, set `src: "/bts/set1.jpg"` |
| Logo | Replace `public/logo.jpg` and `src/app/icon.jpg` |

The contact form needs no server: it builds the enquiry as a message and opens WhatsApp
(or email, or an Instagram DM if neither is set).

## Structure

- `src/app/` — layout (fonts, SEO metadata), page, global styles
- `src/components/sections.tsx` — every section of the page
- `src/components/client.tsx` — interactive bits (scroll reveal, nav, countdown, video lightbox)
- `src/components/ContactForm.tsx` — enquiry form
