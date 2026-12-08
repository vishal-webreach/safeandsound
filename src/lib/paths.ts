/**
 * Prefix a root-relative path with the configured `base` (e.g. `/safeandsound` on GitHub Pages).
 * External URLs, `tel:`, `mailto:` and protocol-relative links are returned unchanged.
 */
const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');

export const withBase = (path: string): string =>
  path.startsWith('/') && !path.startsWith('//') ? `${BASE}${path}` : path;
