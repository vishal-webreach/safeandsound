# Safe and Sound Bus Transportation

Astro 7 + Tailwind CSS 4 + TypeScript (strict). No UI framework — interactivity is plain `<script>` in Astro components.

```sh
npm run dev       # or: npx astro dev --background
npm run build     # static output in ./dist
npx astro check   # type-check
```

## Where to edit

| What | File |
| --- | --- |
| Business name, phone, email, address, DOT #, socials, stats, nav | `src/config/site.ts` |
| Production domain (canonical URLs, sitemap, OG) | `astro.config.mjs` → `site` |
| Services / Fleet / Destinations / Blog | `src/content/{services,fleet,destinations,blog}/*.md` |
| FAQs / Testimonials | `src/content/faqs.json`, `src/content/testimonials.json` |
| Brand colours & fonts | `src/styles/global.css` (`@theme`), `astro.config.mjs` (`fonts`) |
| A section's background colour | `theme="light" \| "silver" \| "ivory" \| "dark"` on its `<Section>` component (tokens in `.theme-*`, `global.css`) |
| Form submission endpoint | `.env` → `PUBLIC_FORM_ENDPOINT` (see `.env.example`) |

**Images:** add an `image:` (services, destinations), `image:` (fleet) or `cover:` (blog) path in an entry's
front-matter and Astro optimizes it automatically. Drop photos into `src/assets/images/gallery/` and the
"Our Team at Work" gallery appears on the home page.

## Structure

```text
src/
  components/
    header/   Header (brand row + sticky nav bar), NavItem (CSS dropdowns), MobileMenu (native popover)
    home/     Hero, QuoteSection, About, Services, Fleet, WhyChooseUs, Destinations,
              Gallery, Stats, Testimonials, Faq, Contact
    forms/    LeadForm, QuoteForm, ContactForm  (server-rendered + small vanilla script)
    footer/   Footer
    seo/      SEO (meta, OG, Twitter, JSON-LD)
    ui/       Button, Icon (inline SVG), SectionHeading, Ornament, SocialLinks, FloatingActions
  content.config.ts   collection schemas (zod)
  lib/                content queries, JSON-LD builders, form submit
  pages/              index.astro, robots.txt.ts
```
