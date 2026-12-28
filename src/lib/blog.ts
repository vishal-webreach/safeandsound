/** Helpers for the blog: reading time, related posts and date formatting. */
import type { CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'blog'>;

/** Posts shown per listing page (/blog/, /blog/2/ …). */
export const POSTS_PER_PAGE = 9;

/** Words in the post body, ignoring Markdown symbols. */
export const wordCount = (post: Post) =>
  (post.body ?? '').replace(/\]\([^)]*\)/g, ']').replace(/[#>*_`|\-[\]()]/g, ' ').split(/\s+/).filter(Boolean).length;

/** Estimated minutes to read, at ~220 words a minute (minimum 1). */
export const readingTime = (post: Post) => Math.max(1, Math.round(wordCount(post) / 220));

export const formatDate = (date: Date) =>
  date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });

/** ISO date (YYYY-MM-DD) for <time datetime> and structured data. */
export const isoDate = (date: Date) => date.toISOString().slice(0, 10);

