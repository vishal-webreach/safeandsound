import { defineCollection, reference } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';

/** Icon names available in src/components/ui/Icon.astro */
const iconName = z.enum([
  'city', 'briefcase', 'plane', 'parking', 'rings', 'car', 'trophy', 'globe',
  'shield', 'seat', 'clock', 'star', 'wifi', 'plug', 'snow', 'tv', 'restroom', 'music',
  'users', 'bus', 'pin', 'calendar', 'route', 'headset',
]);

/** Charter services (City Tours, Corporate Events …) */
const services = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/services' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      excerpt: z.string().max(180),
      icon: iconName,
      highlights: z.array(z.string()).min(1).max(4),
      image: image().optional(),
      imageAlt: z.string().optional(),
      order: z.number().default(99),
      featured: z.boolean().default(false),
      // ── Detail page (/services/<id>/) ──
      /** Background photo for the page header (decorative) */
      heroImage: image().optional(),
      /** <title> without the brand suffix; defaults to `title` */
      seoTitle: z.string().max(44).optional(),
      /** Meta description; defaults to `excerpt` */
      seoDescription: z.string().max(160).optional(),
      /** "Ideal for" cards */
      idealFor: z.array(z.object({ icon: iconName, title: z.string(), text: z.string() })).max(4).default([]),
      /** Recommended vehicles, by fleet entry id */
      vehicles: z.array(reference('fleet')).default([]),
    }),
});

/** Vehicles */
const fleet = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/fleet' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      passengers: z.number().int().positive(),
      category: z.enum(['Sedan', 'SUV', 'Van', 'Minibus', 'Mini Coach', 'Motor Coach']),
      badge: z.string().optional(),
      excerpt: z.string(),
      amenities: z.array(z.string()).min(1),
      image: image().optional(),
      imageAlt: z.string().optional(),
      order: z.number().default(99),
      featured: z.boolean().default(false),
      // ── Detail page (/fleet/<id>/); the Markdown body is its description ──
      /** <title> without the brand suffix; defaults to `title` */
      seoTitle: z.string().max(44).optional(),
      /** Meta description; defaults to `excerpt` */
      seoDescription: z.string().max(160).optional(),
    }),
});

/** Tour destinations / service locations */
const destinations = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/destinations' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      region: z.string(),
      excerpt: z.string(),
      attractions: z.array(z.string()).min(1),
      image: image().optional(),
      order: z.number().default(99),
      featured: z.boolean().default(false),
      // ── Detail page (/locations/<id>/); the Markdown body is its description ──
      /** <title> without the brand suffix; defaults to "Charter Bus Rental in <title>" */
      seoTitle: z.string().max(44).optional(),
      /** Meta description; defaults to `excerpt` */
      seoDescription: z.string().max(160).optional(),
      /** Popular services here, by service id */
      services: z.array(reference('services')).default([]),
      /** Recommended vehicles, by fleet id; the first one is pictured in the overview */
      vehicles: z.array(reference('fleet')).default([]),
    }),
});

/** Blog / stories */
const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      pubDate: z.coerce.date(),
      category: z.string(),
      author: z.string().default('Safe and Sound Team'),
      cover: image().optional(),
      coverAlt: z.string().optional(),
      draft: z.boolean().default(false),
    }),
});

/** Customer testimonials (JSON) */
const testimonials = defineCollection({
  loader: file('src/content/testimonials.json'),
  schema: z.object({
    id: z.string(),
    name: z.string(),
    company: z.string().optional(),
    quote: z.string(),
    rating: z.number().min(1).max(5).default(5),
  }),
});

/** FAQ (JSON) — also emitted as FAQPage structured data */
const faqs = defineCollection({
  loader: file('src/content/faqs.json'),
  schema: z.object({
    id: z.string(),
    /** Page the question belongs to: every page has its own FAQ ('home', 'about', 'services', …) */
    page: z.string().default('home'),
    question: z.string(),
    answer: z.string(),
    order: z.number().default(99),
  }),
});

export const collections = { services, fleet, destinations, blog, testimonials, faqs };
