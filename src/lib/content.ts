import { getCollection, type CollectionEntry } from 'astro:content';
import { withBase } from './paths';

const byOrder = <T extends { data: { order: number } }>(a: T, b: T) => a.data.order - b.data.order;

export async function getServices(opts: { featured?: boolean } = {}) {
  const all = await getCollection('services', ({ data }) => (opts.featured ? data.featured : true));
  return all.sort(byOrder);
}

export async function getFleet(opts: { featured?: boolean } = {}) {
  const all = await getCollection('fleet', ({ data }) => (opts.featured ? data.featured : true));
  return all.sort(byOrder);
}

export async function getDestinations(opts: { featured?: boolean } = {}) {
  const all = await getCollection('destinations', ({ data }) => (opts.featured ? data.featured : true));
  return all.sort(byOrder);
}

export async function getPosts(limit?: number) {
  const posts = (await getCollection('blog', ({ data }) => !data.draft)).sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf(),
  );
  return typeof limit === 'number' ? posts.slice(0, limit) : posts;
}

export async function getFaqs() {
  return (await getCollection('faqs')).sort(byOrder);
}

export async function getTestimonials() {
  return getCollection('testimonials');
}

/** URL helpers — single source of truth for future detail pages. */
export const url = {
  service: (e: CollectionEntry<'services'>) => withBase(`/services/${e.id}/`),
  fleet: (e: CollectionEntry<'fleet'>) => withBase(`/fleet/${e.id}/`),
  destination: (e: CollectionEntry<'destinations'>) => withBase(`/destinations/${e.id}/`),
  post: (e: CollectionEntry<'blog'>) => withBase(`/blog/${e.id}/`),
};
