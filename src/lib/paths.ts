/**
 * Prefix a root-relative path with the configured `base` (e.g. `/safeandsound` on GitHub Pages).
 * External URLs, `tel:`, `mailto:`, protocol-relative links and paths that already
 * include the base (e.g. image URLs from getImage) are returned unchanged.
 */
const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');

export const withBase = (path: string): string => {
  if (!path.startsWith('/') || path.startsWith('//')) return path;
  if (BASE && (path === BASE || path.startsWith(`${BASE}/`))) return path;
  return `${BASE}${path}`;
};
