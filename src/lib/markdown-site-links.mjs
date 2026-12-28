/**
 * Sätteri hast plugin (Astro's Markdown processor) for blog posts and other Markdown:
 * - Site links written as "/fleet/" get the deploy base path (e.g. "/safeandsound/fleet/"),
 *   so posts can use plain root-relative links and still work on GitHub Pages.
 * - "/#quote" links open the quote popup (data-quote-modal), like the site's buttons.
 * - External links open in a new tab with rel="noopener noreferrer".
 * - Tables are wrapped in a scrollable box so wide tables don't break the layout on phones.
 *
 * @param {{ base?: string }} [options]
 */
export function siteLinksPlugin({ base = '/' } = {}) {
  const prefix = base.replace(/\/$/, '');

  return {
    name: 'site-links',
    element: [
      {
        filter: ['a'],
        /** @param {any} node @param {any} ctx */
        visit(node, ctx) {
          const href = node.properties?.href;
          if (typeof href !== 'string') return;
          if (/^https?:\/\//.test(href)) {
            ctx.setProperty(node, 'target', '_blank');
            ctx.setProperty(node, 'rel', ['noopener', 'noreferrer']);
          } else if (href.startsWith('/') && !href.startsWith('//')) {
            if (href === '/#quote') ctx.setProperty(node, 'dataQuoteModal', '');
            if (prefix && href !== prefix && !href.startsWith(`${prefix}/`)) ctx.setProperty(node, 'href', `${prefix}${href}`);
          }
        },
      },
      {
        filter: ['table'],
        /** @param {any} node @param {any} ctx */
        visit(node, ctx) {
          ctx.wrapNode(node, { type: 'element', tagName: 'div', properties: { className: ['prose-table'] }, children: [] });
        },
      },
    ],
  };
}
