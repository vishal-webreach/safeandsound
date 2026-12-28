// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { satteri } from '@astrojs/markdown-satteri';
import { siteLinksPlugin } from './src/lib/markdown-site-links.mjs';

const base = process.env.BASE_PATH || '/';

// https://astro.build/config
export default defineConfig({
  // TODO: replace with the production domain before deploying (used for canonical URLs, OG tags & sitemap).
  // SITE_URL / BASE_PATH are set by the GitHub Pages workflow to serve under https://<user>.github.io/<repo>/.
  site: process.env.SITE_URL || 'https://www.safeandsoundbus.com',
  base,
  // Every page URL ends in '/', matching the folder-style files GitHub Pages serves.
  trailingSlash: 'always',

  integrations: [sitemap()],

  // Blog Markdown: base-aware site links, quote-popup links, safe external links, scrollable tables.
  markdown: {
    processor: satteri({ hastPlugins: [siteLinksPlugin({ base })] }),
  },

  // Prefetch internal links on hover for near-instant navigation.
  prefetch: { prefetchAll: false, defaultStrategy: 'hover' },

  // Self-hosted, subset & preloaded fonts via the Astro Fonts API (no third-party requests at runtime).
  fonts: [
    {
      provider: fontProviders.google(),
      name: 'Cinzel',
      cssVariable: '--font-cinzel',
      weights: ['400 800'],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['Georgia', 'serif'],
    },
    {
      provider: fontProviders.google(),
      name: 'Manrope',
      cssVariable: '--font-manrope',
      weights: ['300 800'],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['system-ui', 'sans-serif'],
    },
    {
      provider: fontProviders.google(),
      name: 'Great Vibes',
      cssVariable: '--font-great-vibes',
      weights: [400],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['cursive'],
    },
  ],

  image: {
    responsiveStyles: true,
  },

  build: {
    inlineStylesheets: 'auto',
  },

  vite: {
    plugins: [tailwindcss()],
  },
});
