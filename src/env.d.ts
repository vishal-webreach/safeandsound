/// <reference types="astro/client" />

interface ImportMetaEnv {
  /** Optional form endpoint (Formspree, Web3Forms, custom API…). See src/lib/forms.ts */
  readonly PUBLIC_FORM_ENDPOINT?: string;
  /** "true" = preview build: noindex every page and disallow crawling (set by the GitHub Pages workflow). */
  readonly PUBLIC_NOINDEX?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
