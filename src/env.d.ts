/// <reference types="astro/client" />

interface ImportMetaEnv {
  /** Optional form endpoint (Formspree, Web3Forms, custom API…). See src/lib/forms.ts */
  readonly PUBLIC_FORM_ENDPOINT?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
