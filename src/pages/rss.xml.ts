/** RSS feed of published blog posts: /rss.xml (linked from every page's <head>). */
import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { site } from '../config/site';
import { getPosts } from '../lib/content';
import { withBase } from '../lib/paths';

export async function GET(context: APIContext) {
  const siteURL = context.site ?? new URL(context.url.origin);
  const posts = (await getPosts()).filter((p) => !p.data.draft);
  return rss({
    title: `${site.name} Blog`,
    description: 'Group travel guides and planning tips from the Safe and Sound team.',
    site: new URL(withBase('/'), siteURL).href,
    trailingSlash: true,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.pubDate,
      link: new URL(withBase(`/blog/${post.id}/`), siteURL).href,
    })),
    customData: '<language>en-us</language>',
  });
}
