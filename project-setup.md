# Project Setup Playbook — Astro + React + TypeScript + Tailwind

A reusable blueprint for starting every new website. Copy this file into an **empty folder**,
fill in **Section 0**, then tell Claude Code:

> Read `project-setup.md` and set up the project exactly as described. Run every step,
> create every file, and finish with the verification checklist in Section 10.

You can also follow it by hand. Every command is meant to run from the project root.

---

## 0. Project inputs (fill these in first)

```yaml
projectName: my-site                # npm package name (kebab-case)
siteName: My Business Name          # Display name
shortName: My Business              # Used in <title> suffix
domain: https://www.example.com     # Production URL (canonical, OG, sitemap)
description: One-sentence description of the business for SEO.
locale: en_US
lang: en
themeColor: '#0b0b0c'
fonts:                              # Google font names, loaded via the Astro Fonts API
  display: Playfair Display
  body: Inter
brandColors:                        # Main brand color (scale 50–950 is generated in global.css)
  primary: '#d4a537'
  dark: '#0b0b0c'
needs:                              # Set true/false. Claude adds only what is enabled.
  blog: true                        # MDX + content collection + RSS + typography
  forms: true                       # React form islands (contact / quote)
  sharedState: false                # nanostores for state shared between React islands
  animations: false                 # motion (React) animations
  iconSets: false                   # astro-icon + Iconify sets (else a custom Icon.astro)
  ssr: false                        # true = on-demand server rendering + adapter + Actions
  adapter: none                     # none | vercel | netlify | node | cloudflare
```

---

## 1. Requirements

- **Node.js**: current LTS. Check `engines` in `node_modules/astro/package.json` after install
  and copy the same range into this project's `package.json`.
- **npm** (default). With pnpm, also install `sharp` explicitly for image optimization.
- **VS Code extensions**: Astro, Tailwind CSS IntelliSense, Prettier, ESLint (added in Step 6).

---

## 2. Create the project

```bash
# 1) Scaffold a minimal Astro project in the current folder
npm create astro@latest . -- --template minimal --install --git --yes

# 2) Add official integrations (this edits astro.config.mjs and tsconfig.json for you)
npx astro add react tailwind sitemap --yes

# 3) Blog only (needs.blog)
npx astro add mdx --yes
npm i @astrojs/rss @tailwindcss/typography

# 4) Deploy adapter only (needs.ssr). Pick one:
# npx astro add vercel --yes | netlify | node | cloudflare
```

### Runtime dependencies

```bash
npm i clsx tailwind-merge          # class merging for React components
```

Install these only when the matching option in Section 0 is enabled:

```bash
npm i react-hook-form @hookform/resolvers zod   # needs.forms (validated React forms)
npm i nanostores @nanostores/react               # needs.sharedState
npm i motion                                     # needs.animations
npm i astro-icon @iconify-json/lucide            # needs.iconSets
```

### Dev dependencies

```bash
npm i -D @astrojs/check typescript \
  prettier prettier-plugin-astro prettier-plugin-tailwindcss \
  eslint @eslint/js typescript-eslint globals \
  eslint-plugin-astro eslint-plugin-jsx-a11y eslint-plugin-react-hooks
```

---

## 3. Folder structure

Create this structure. Folders that are empty at the start get a `.gitkeep` file.

```
my-site/
├─ public/                        # Served as-is (never processed)
│  ├─ favicon.svg
│  ├─ apple-touch-icon.png        # 180×180
│  └─ og-image.jpg                # 1200×630 default social image
├─ src/
│  ├─ assets/                     # Processed and optimized by Astro (use <Image>/<Picture>)
│  │  └─ images/
│  │     ├─ brand/                # logo
│  │     ├─ hero/
│  │     └─ <section-name>/       # one folder per section, kebab-case file names, .webp
│  ├─ components/
│  │  ├─ ui/                      # Small reusable primitives: Button, Icon, Section, Heading
│  │  ├─ layout/                  # Header, Footer, MobileMenu, NavItem
│  │  ├─ sections/                # Page sections grouped by page
│  │  │  └─ home/                 # Hero.astro, About.astro, Services.astro, Faq.astro …
│  │  ├─ forms/                   # React islands (.tsx): ContactForm, QuoteForm
│  │  └─ seo/                     # SEO.astro (meta, OG, JSON-LD)
│  ├─ config/
│  │  └─ site.ts                  # Business info, nav, socials: the ONE source of truth
│  ├─ content/                    # Content collection data (.md / .mdx / .json)
│  │  ├─ blog/
│  │  └─ faqs.json
│  ├─ layouts/
│  │  ├─ BaseLayout.astro         # <html>, <head>, fonts, SEO, header/footer
│  │  └─ BlogPostLayout.astro     # (needs.blog)
│  ├─ lib/                        # Plain TS helpers (no UI)
│  │  ├─ utils.ts                 # cn(), formatDate() …
│  │  ├─ content.ts               # getCollection wrappers (sorted, filtered)
│  │  └─ schema.ts                # JSON-LD builders (Organization, FAQPage, Article)
│  ├─ pages/                      # File-based routing
│  │  ├─ index.astro
│  │  ├─ 404.astro
│  │  ├─ robots.txt.ts
│  │  ├─ blog/                    # (needs.blog)
│  │  │  ├─ index.astro
│  │  │  └─ [...slug].astro
│  │  └─ rss.xml.ts               # (needs.blog)
│  ├─ stores/                     # (needs.sharedState) nanostores
│  ├─ styles/
│  │  └─ global.css               # Tailwind import + @theme design tokens
│  ├─ types/                      # Shared TS types (when lib/ is not the right home)
│  └─ content.config.ts           # Collection definitions + Zod schemas
├─ .vscode/
│  ├─ extensions.json
│  └─ settings.json
├─ .editorconfig
├─ .env.example
├─ .gitignore
├─ .prettierrc.json
├─ .prettierignore
├─ astro.config.mjs
├─ eslint.config.js
├─ package.json
├─ tsconfig.json
├─ AGENTS.md                      # Generated by create-astro; keep it
└─ README.md
```

### Naming rules

| Item | Convention | Example |
|---|---|---|
| Components / layouts | PascalCase | `SectionHeading.astro`, `QuoteForm.tsx` |
| Pages, content, images | kebab-case | `about-us.astro`, `airport-transfers.webp` |
| Helpers / config | camelCase exports in kebab/lowercase files | `lib/utils.ts → cn()` |
| CSS tokens | `--color-<name>-<shade>` | `--color-brand-500` |

---

## 4. Config files

### `astro.config.mjs`

```js
// @ts-check
import { defineConfig, envField, fontProviders } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import mdx from '@astrojs/mdx'; // needs.blog
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://www.example.com', // ← domain from Section 0 (canonical, OG, sitemap)
  trailingSlash: 'ignore',
  // output: 'server', adapter: vercel(), // needs.ssr. Leave out for a fully static site.

  integrations: [react(), sitemap(), mdx()],

  // Prefetch internal links on hover for near-instant navigation.
  prefetch: { prefetchAll: false, defaultStrategy: 'hover' },

  // Self-hosted, subset & preloaded fonts (no third-party requests at runtime).
  fonts: [
    {
      provider: fontProviders.google(),
      name: 'Playfair Display',
      cssVariable: '--font-heading',
      weights: ['400 800'],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['Georgia', 'serif'],
    },
    {
      provider: fontProviders.google(),
      name: 'Inter',
      cssVariable: '--font-body',
      weights: ['300 800'],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['system-ui', 'sans-serif'],
    },
  ],

  // Type-safe environment variables (import from 'astro:env/client' or 'astro:env/server').
  env: {
    schema: {
      PUBLIC_FORM_ENDPOINT: envField.string({ context: 'client', access: 'public', optional: true }),
      // CONTACT_API_KEY: envField.string({ context: 'server', access: 'secret' }),
    },
  },

  image: { responsiveStyles: true },
  build: { inlineStylesheets: 'auto' },

  vite: { plugins: [tailwindcss()] },
});
```

### `tsconfig.json`

```json
{
  "extends": "astro/tsconfigs/strict",
  "include": [".astro/types.d.ts", "**/*"],
  "exclude": ["dist"],
  "compilerOptions": {
    "jsx": "react-jsx",
    "jsxImportSource": "react",
    "paths": {
      "@/*": ["./src/*"]
    }
  }
}
```

> Import with the alias everywhere: `import { site } from '@/config/site'`.
> TypeScript 6 deprecates `baseUrl`, so `paths` above is relative to `tsconfig.json`.

### `package.json` scripts

```json
{
  "scripts": {
    "dev": "astro dev",
    "build": "astro check && astro build",
    "preview": "astro preview",
    "check": "astro check",
    "lint": "eslint .",
    "lint:fix": "eslint . --fix",
    "format": "prettier --write .",
    "format:check": "prettier --check .",
    "validate": "npm run check && npm run lint && npm run format:check",
    "astro": "astro"
  }
}
```

### `eslint.config.js`

```js
import js from '@eslint/js';
import { defineConfig } from 'eslint/config';
import tseslint from 'typescript-eslint';
import astro from 'eslint-plugin-astro';
import jsxA11y from 'eslint-plugin-jsx-a11y';
import reactHooks from 'eslint-plugin-react-hooks';
import globals from 'globals';

export default defineConfig(
  { ignores: ['dist/', '.astro/', 'node_modules/', 'public/'] },
  js.configs.recommended,
  tseslint.configs.recommended,
  astro.configs.recommended,
  astro.configs['jsx-a11y-recommended'],
  {
    languageOptions: { globals: { ...globals.browser, ...globals.node } },
  },
  { files: ['**/*.{jsx,tsx}'], ...jsxA11y.flatConfigs.recommended },
  {
    files: ['**/*.{jsx,tsx}'],
    plugins: { 'react-hooks': reactHooks },
    rules: {
      'react-hooks/rules-of-hooks': 'error',
      'react-hooks/exhaustive-deps': 'warn',
    },
  },
  {
    rules: {
      '@typescript-eslint/no-unused-vars': ['warn', { argsIgnorePattern: '^_' }],
      '@typescript-eslint/consistent-type-imports': 'warn',
    },
  },
);
```

### `.prettierrc.json`

```json
{
  "semi": true,
  "singleQuote": true,
  "trailingComma": "all",
  "printWidth": 110,
  "plugins": ["prettier-plugin-astro", "prettier-plugin-tailwindcss"],
  "tailwindStylesheet": "./src/styles/global.css",
  "overrides": [{ "files": "*.astro", "options": { "parser": "astro" } }]
}
```

> `prettier-plugin-tailwindcss` must stay **last** in `plugins`. It sorts Tailwind classes.

### `.prettierignore`

```
dist
.astro
node_modules
package-lock.json
pnpm-lock.yaml
public
```

### `.editorconfig`

```ini
root = true

[*]
charset = utf-8
end_of_line = lf
indent_style = space
indent_size = 2
insert_final_newline = true
trim_trailing_whitespace = true

[*.md]
trim_trailing_whitespace = false
```

### `.vscode/extensions.json`

```json
{
  "recommendations": [
    "astro-build.astro-vscode",
    "bradlc.vscode-tailwindcss",
    "esbenp.prettier-vscode",
    "dbaeumer.vscode-eslint"
  ],
  "unwantedRecommendations": []
}
```

### `.vscode/settings.json`

```json
{
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "[astro]": { "editor.defaultFormatter": "astro-build.astro-vscode" },
  "editor.codeActionsOnSave": { "source.fixAll.eslint": "explicit" },
  "eslint.validate": ["javascript", "typescript", "javascriptreact", "typescriptreact", "astro"],
  "files.associations": { "*.css": "tailwindcss" },
  "tailwindCSS.experimental.classRegex": [["cn\\(([^)]*)\\)", "[\"'`]([^\"'`]*).*?[\"'`]"]]
}
```

### `.gitignore` (append to the generated one)

```
.env
.env.*
!.env.example
.vscode/*
!.vscode/extensions.json
!.vscode/settings.json
.idea/
.DS_Store
```

### `.env.example`

```bash
# Where React forms POST their JSON (Formspree, Web3Forms, own API…).
# Leave empty to fall back to a mailto: link.
PUBLIC_FORM_ENDPOINT=
```

---

## 5. Starter source files

### `src/styles/global.css`

```css
@import 'tailwindcss';
@plugin '@tailwindcss/typography'; /* needs.blog: enables `prose` classes */

/* Design tokens. Tailwind v4 generates utilities from these (bg-brand-500, font-display…) */
@theme inline {
  --font-display: var(--font-heading), Georgia, serif;
  --font-sans: var(--font-body), system-ui, sans-serif;
}

@theme {
  --color-brand-50: #fdf8ea;
  --color-brand-100: #fbf1d4;
  --color-brand-300: #efcf7c;
  --color-brand-500: #d4a537; /* ← brandColors.primary */
  --color-brand-700: #8e6620;
  --color-brand-900: #3d2c0e;

  --color-ink-950: #0b0b0c; /* ← brandColors.dark */
  --color-ink-800: #1e1e21;
  --color-ink-600: #3a3a3f;

  --container-content: 76rem;
  --ease-out-soft: cubic-bezier(0.22, 1, 0.36, 1);
}

@layer base {
  html {
    scroll-behavior: smooth;
    -webkit-font-smoothing: antialiased;
  }
  body {
    @apply bg-white font-sans text-ink-950;
  }
  h1, h2, h3, h4 {
    @apply font-display text-balance;
  }
  :focus-visible {
    @apply outline-2 outline-offset-2 outline-brand-500;
  }
}

@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

### `src/config/site.ts`

```ts
/** Central business & SEO config. Every component reads from here. */
export const site = {
  name: 'My Business Name',
  shortName: 'My Business',
  description: 'One-sentence description of the business for SEO.',
  locale: 'en_US',
  lang: 'en',
  themeColor: '#0b0b0c',
  ogImage: '/og-image.jpg',
  contact: {
    phone: '+1 (555) 000-0000', // PLACEHOLDER
    phoneHref: 'tel:+15550000000', // PLACEHOLDER
    email: 'hello@example.com', // PLACEHOLDER
  },
  social: [
    { name: 'Instagram', href: 'https://instagram.com/' }, // PLACEHOLDER
  ],
} as const;

export const nav = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/#about' },
  { label: 'Services', href: '/#services' },
  { label: 'Contact', href: '/#contact' },
] as const;
```

### `src/lib/utils.ts`

```ts
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

/** Merge conditional Tailwind classes without conflicts. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const formatDate = (date: Date, locale = 'en-US') =>
  date.toLocaleDateString(locale, { year: 'numeric', month: 'long', day: 'numeric' });
```

### `src/components/seo/SEO.astro`

```astro
---
import { site } from '@/config/site';

interface Props {
  title?: string;
  description?: string;
  image?: string;
  canonical?: string;
  noindex?: boolean;
  type?: 'website' | 'article';
  schema?: Record<string, unknown> | Record<string, unknown>[];
}

const {
  title,
  description = site.description,
  image = site.ogImage,
  canonical,
  noindex = false,
  type = 'website',
  schema,
} = Astro.props;

const fullTitle = title ? `${title} | ${site.shortName}` : site.name;
const base = Astro.site ?? Astro.url;
const canonicalURL = new URL(canonical ?? Astro.url.pathname, base);
const imageURL = new URL(image, base);
const schemas = schema ? (Array.isArray(schema) ? schema : [schema]) : [];
---

<title>{fullTitle}</title>
<meta name="description" content={description} />
<link rel="canonical" href={canonicalURL} />
<meta name="robots" content={noindex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large'} />
<meta name="theme-color" content={site.themeColor} />
<link rel="icon" href="/favicon.svg" type="image/svg+xml" />
<link rel="apple-touch-icon" href="/apple-touch-icon.png" />
<link rel="sitemap" href="/sitemap-index.xml" />

<meta property="og:type" content={type} />
<meta property="og:site_name" content={site.name} />
<meta property="og:locale" content={site.locale} />
<meta property="og:title" content={fullTitle} />
<meta property="og:description" content={description} />
<meta property="og:url" content={canonicalURL} />
<meta property="og:image" content={imageURL} />
<meta name="twitter:card" content="summary_large_image" />

{schemas.map((s) => <script is:inline type="application/ld+json" set:html={JSON.stringify(s)} />)}
```

### `src/layouts/BaseLayout.astro`

```astro
---
import '@/styles/global.css';
import { Font } from 'astro:assets';
import { ClientRouter } from 'astro:transitions'; // optional: SPA-like page transitions
import SEO from '@/components/seo/SEO.astro';
import Header from '@/components/layout/Header.astro';
import Footer from '@/components/layout/Footer.astro';
import { site } from '@/config/site';

type Props = import('astro/types').ComponentProps<typeof SEO>;
const seo = Astro.props;
---

<!doctype html>
<html lang={site.lang}>
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="generator" content={Astro.generator} />
    <Font cssVariable="--font-body" preload={[{ subset: 'latin' }]} />
    <Font cssVariable="--font-heading" preload={[{ subset: 'latin' }]} />
    <SEO {...seo} />
    <ClientRouter />
    <slot name="head" />
  </head>
  <body class="min-h-dvh">
    <a href="#main" class="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50">
      Skip to content
    </a>
    <Header />
    <main id="main"><slot /></main>
    <Footer />
  </body>
</html>
```

### `src/content.config.ts`

```ts
import { defineCollection } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string().max(160),
      pubDate: z.coerce.date(),
      updatedDate: z.coerce.date().optional(),
      cover: image().optional(),
      coverAlt: z.string().optional(),
      tags: z.array(z.string()).default([]),
      draft: z.boolean().default(false),
    }),
});

const faqs = defineCollection({
  loader: file('src/content/faqs.json'),
  schema: z.object({
    id: z.string(),
    question: z.string(),
    answer: z.string(),
    order: z.number().default(99),
  }),
});

export const collections = { blog, faqs };
```

### `src/pages/robots.txt.ts`

```ts
import type { APIRoute } from 'astro';

export const GET: APIRoute = ({ site }) =>
  new Response(`User-agent: *\nAllow: /\n\nSitemap: ${new URL('sitemap-index.xml', site).href}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
```

### `src/pages/404.astro`

```astro
---
import BaseLayout from '@/layouts/BaseLayout.astro';
---

<BaseLayout title="Page not found" noindex>
  <section class="mx-auto grid min-h-[60vh] max-w-content place-items-center px-6 text-center">
    <div>
      <h1 class="text-5xl">404</h1>
      <p class="mt-4">Sorry, that page doesn't exist.</p>
      <a href="/" class="mt-8 inline-block underline">Back to home</a>
    </div>
  </section>
</BaseLayout>
```

### `src/pages/index.astro`

```astro
---
import BaseLayout from '@/layouts/BaseLayout.astro';
import Hero from '@/components/sections/home/Hero.astro';
---

<BaseLayout>
  <Hero />
</BaseLayout>
```

Also create minimal `Header.astro`, `Footer.astro`, `Hero.astro`, `ui/Button.astro`,
`ui/Section.astro` and `ui/SectionHeading.astro` that read from `site.ts` / `nav`.

---

## 6. Best-practice rules for every project

### Astro
- **Astro components by default.** Use React (`.tsx`) only for real interactivity: forms,
  carousels, filters, modals with state.
- **Hydrate as late as possible:** `client:visible` (below the fold) > `client:idle` >
  `client:load` (only for above-the-fold interactive UI). Never hydrate static content.
- **Images:** put them in `src/assets/` and render them with `<Image>` / `<Picture>` from
  `astro:assets`. Always give `alt`. Use `loading="eager"` + `fetchpriority="high"` only for
  the hero (LCP) image. `public/` is for files that must keep their exact URL (favicon, OG image).
- **Content:** every list of repeated content (services, team, FAQs, posts) is a content
  collection with a Zod schema. No hard-coded arrays inside components.
- **Config in one place:** business name, phone, email, socials and nav live in
  `src/config/site.ts`.
- **Env vars:** declare them in `env.schema` in `astro.config.mjs`. Import from
  `astro:env/client` or `astro:env/server`, never use `import.meta.env` directly.
- **Fonts:** only through the Astro Fonts API (self-hosted, subset, preloaded).
- **Prefetch** is on (hover). Add `data-astro-prefetch="viewport"` on key CTAs.
- **SSR projects only:** use **Astro Actions** (`src/actions/index.ts`) for form submissions
  and `export const prerender = true` on every page that can stay static.

### React
- Function components + hooks only. Props typed with an `interface`.
- Use `cn()` for conditional classes.
- Forms: `react-hook-form` + `zodResolver`. Disable the button while submitting, show
  success/error states, and label every field (`<label htmlFor>`).
- Share state between islands with **nanostores**, not React Context. Islands don't share
  a React tree.

### TypeScript
- `strict` preset, no `any`. Use `import type` for types.
- Use `CollectionEntry<'blog'>` and `ComponentProps<typeof X>` instead of duplicating types.
- Import through the `@/` alias, no `../../../`.

### Tailwind v4
- Design tokens live in `@theme` in `global.css`. There is no `tailwind.config.js`.
- Use theme utilities (`bg-brand-500`), not arbitrary hex values (`bg-[#d4a537]`).
- Mobile-first: base classes for mobile, then `sm:` / `md:` / `lg:`.

### SEO & accessibility
- One `<h1>` per page; headings in order.
- Every page passes `title` + `description` to the layout.
- JSON-LD: `Organization` / `LocalBusiness` on home, `FAQPage` on the FAQ, `Article` on posts.
- Sitemap + `robots.txt` + canonical URLs come from `site` in `astro.config.mjs`.
- Skip link, visible focus styles, `prefers-reduced-motion` respected, color contrast ≥ 4.5:1.

---

## 7. Optional add-ons (only when enabled in Section 0)

| Need | Setup |
|---|---|
| Blog | `pages/blog/index.astro` (list), `pages/blog/[...slug].astro` using `getStaticPaths` + `render(entry)`, `rss.xml.ts` with `@astrojs/rss`, `prose` classes from typography |
| Forms | `components/forms/ContactForm.tsx` posting JSON to `PUBLIC_FORM_ENDPOINT`. With SSR, use an Astro Action instead |
| Icons | `astro-icon` integration + `<Icon name="lucide:phone" />`. Otherwise a custom `ui/Icon.astro` with inline SVG paths |
| Animations | `motion` in React islands. Plain Astro: CSS + `IntersectionObserver` in a `<script>` |
| i18n | `i18n: { locales: ['en', 'es'], defaultLocale: 'en' }` in config, plus `src/i18n/` dictionaries |
| Analytics | Add one script in `BaseLayout` `head`. Consider `@astrojs/partytown` for third-party scripts |

---

## 8. Starting the dev server

```bash
astro dev --background     # as required by AGENTS.md
astro dev status
astro dev logs
astro dev stop
```

(`npm run dev` also works for a normal foreground session.)

---

## 9. README.md template

Generate a short README with: project name, stack, `npm` scripts table, folder structure
summary, where to edit business info (`src/config/site.ts`), how to add content
(`src/content/*`), env vars (`.env.example`), and deploy notes.

---

## 10. Verification checklist (must all pass before the setup counts as done)

```bash
npm run check          # astro check: 0 errors
npm run lint           # eslint: 0 errors
npm run format         # format everything once
npm run build          # production build succeeds
npm run preview        # open the site and confirm it renders
```

- [ ] Home page renders with fonts, header, footer and hero
- [ ] `/404`, `/robots.txt` and `/sitemap-index.xml` work
- [ ] View source shows title, description, canonical, OG tags and JSON-LD
- [ ] React island hydrates (if forms are enabled)
- [ ] No console errors in the browser
- [ ] `site` in `astro.config.mjs` = real domain; PLACEHOLDER values listed for the client
- [ ] Lighthouse (mobile): Performance ≥ 90, Accessibility ≥ 95, Best Practices ≥ 95, SEO = 100
