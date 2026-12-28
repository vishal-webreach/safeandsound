/** Structured data (JSON-LD) builders for rich results. */
import type { CollectionEntry } from 'astro:content';
import { site } from '../config/site';
import { withBase } from './paths';

/** Absolute URL for a root-relative path, including the deploy base path. */
const abs = (siteURL: URL, path: string) => new URL(withBase(path), siteURL).href;

const businessId = (siteURL: URL) => abs(siteURL, '/#business');

/** E.164 phone number, e.g. +15550102030 (from the tel: link). */
const telephone = () => site.contact.phoneHref.replace(/^tel:/, '');

/** Only real profile URLs: placeholders like "https://facebook.com/" are left out. */
const socialProfiles = () =>
  site.social.map((s) => s.href).filter((href) => new URL(href).pathname.replace(/\/$/, '') !== '');

export function organizationSchema(siteURL: URL, logoURL: string) {
  const { contact } = site;
  const sameAs = socialProfiles();
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': businessId(siteURL),
    name: site.name,
    alternateName: site.shortName,
    description: site.description,
    url: abs(siteURL, '/'),
    logo: new URL(logoURL, siteURL).href,
    image: abs(siteURL, site.ogImage),
    telephone: telephone(),
    email: contact.email,
    priceRange: '$$',
    address: {
      '@type': 'PostalAddress',
      streetAddress: contact.address.street,
      addressLocality: contact.address.city,
      addressRegion: contact.address.region,
      postalCode: contact.address.postalCode,
      addressCountry: contact.address.country,
    },
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer service',
      telephone: telephone(),
      email: contact.email,
      areaServed: contact.address.country,
      availableLanguage: ['English'],
    },
    areaServed: site.areaServed.map((name) => ({ '@type': 'Place', name })),
    openingHours: contact.openingHoursSchema,
    ...(sameAs.length > 0 && { sameAs }),
  };
}

export function websiteSchema(siteURL: URL) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': abs(siteURL, '/#website'),
    name: site.name,
    alternateName: site.shortName,
    url: abs(siteURL, '/'),
    inLanguage: 'en-US',
    publisher: { '@id': businessId(siteURL) },
  };
}

export function servicesSchema(siteURL: URL, services: CollectionEntry<'services'>[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Charter Bus & Black Car Services',
    itemListElement: services.map((s, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      item: {
        '@type': 'Service',
        name: s.data.title,
        description: s.data.excerpt,
        serviceType: s.data.title,
        provider: { '@id': businessId(siteURL) },
        areaServed: site.areaServed.map((name) => ({ '@type': 'Place', name })),
      },
    })),
  };
}

type QA = { question: string; answer: string };

/** FAQPage from faqs.json entries or plain { question, answer } pairs (e.g. a blog post's `faqs`). */
export function faqSchema(faqs: (CollectionEntry<'faqs'> | QA)[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => {
      const { question, answer } = 'data' in f ? f.data : f;
      return { '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text: answer } };
    }),
  };
}

/** Breadcrumb trail; `href`s are already base-prefixed (withBase). */
export function breadcrumbSchema(siteURL: URL, crumbs: { label: string; href: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.label,
      item: new URL(c.href, siteURL).href,
    })),
  };
}

/** A page of the site (AboutPage, CollectionPage, ContactPage …) tied to the business. */
export function webPageSchema(
  siteURL: URL,
  page: { type?: string; path: string; name: string; description: string },
) {
  const url = abs(siteURL, page.path);
  return {
    '@context': 'https://schema.org',
    '@type': page.type ?? 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name: page.name,
    description: page.description,
    inLanguage: 'en-US',
    isPartOf: { '@id': abs(siteURL, '/#website') },
    about: { '@id': businessId(siteURL) },
  };
}

/** One service with its detail page. `imageURL` is the optimized image src (from getImage). */
export function serviceSchema(siteURL: URL, service: CollectionEntry<'services'>, imageURL?: string) {
  const url = abs(siteURL, `/services/${service.id}/`);
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${url}#service`,
    name: service.data.title,
    description: service.data.seoDescription ?? service.data.excerpt,
    serviceType: service.data.title,
    url,
    ...(imageURL && { image: new URL(imageURL, siteURL).href }),
    provider: { '@id': businessId(siteURL) },
    areaServed: site.areaServed.map((name) => ({ '@type': 'Place', name })),
  };
}

/** One vehicle for its own page (/fleet/<id>/), offered by the business. */
export function vehicleSchema(siteURL: URL, vehicle: CollectionEntry<'fleet'>, imageURL?: string) {
  const url = abs(siteURL, `/fleet/${vehicle.id}/`);
  return {
    '@context': 'https://schema.org',
    '@type': 'Vehicle',
    '@id': `${url}#vehicle`,
    name: vehicle.data.title,
    description: vehicle.data.seoDescription ?? vehicle.data.excerpt,
    url,
    vehicleSeatingCapacity: vehicle.data.passengers,
    bodyType: vehicle.data.category,
    ...(imageURL && { image: new URL(imageURL, siteURL).href }),
    offers: { '@type': 'Offer', businessFunction: 'http://purl.org/goodrelations/v1#LeaseOut', seller: { '@id': businessId(siteURL) } },
  };
}

/** The fleet as a list of vehicles with seating capacity. `images` maps vehicle id → optimized image src. */
export function fleetSchema(siteURL: URL, fleet: CollectionEntry<'fleet'>[], images: Record<string, string> = {}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Our Luxury Fleet',
    itemListElement: fleet.map((v, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      item: {
        '@type': 'Vehicle',
        name: v.data.title,
        description: v.data.excerpt,
        vehicleSeatingCapacity: v.data.passengers,
        ...(images[v.id] && { image: new URL(images[v.id], siteURL).href }),
      },
    })),
  };
}

/** Destinations we serve, each with its own page. `images` maps location id → optimized image src. */
export function locationsSchema(siteURL: URL, locations: CollectionEntry<'destinations'>[], images: Record<string, string> = {}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Locations We Serve',
    itemListElement: locations.map((l, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      item: {
        '@type': 'TouristDestination',
        name: l.data.title,
        description: l.data.excerpt,
        url: abs(siteURL, `/locations/${l.id}/`),
        address: { '@type': 'PostalAddress', addressRegion: l.data.region, addressCountry: 'US' },
        ...(images[l.id] && { image: new URL(images[l.id], siteURL).href }),
      },
    })),
  };
}

/** Charter service in one location, for its page (/locations/<id>/). */
export function locationServiceSchema(
  siteURL: URL,
  location: CollectionEntry<'destinations'>,
  page: { name: string; description: string; imageURL?: string },
) {
  const url = abs(siteURL, `/locations/${location.id}/`);
  const { title, region } = location.data;
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${url}#service`,
    name: page.name,
    description: page.description,
    serviceType: 'Charter bus rental',
    url,
    ...(page.imageURL && { image: new URL(page.imageURL, siteURL).href }),
    provider: { '@id': businessId(siteURL) },
    areaServed: {
      '@type': title === region ? 'State' : 'City',
      name: title,
      ...(title !== region && { containedInPlace: { '@type': 'State', name: region } }),
    },
  };
}

/** Blog listing: the posts on this page as BlogPosting summaries. `images` maps post id → image src. */
export function blogSchema(
  siteURL: URL,
  page: { path: string; name: string; description: string },
  posts: CollectionEntry<'blog'>[],
  images: Record<string, string> = {},
) {
  const url = abs(siteURL, page.path);
  return {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    '@id': `${url}#blog`,
    url,
    name: page.name,
    description: page.description,
    publisher: { '@id': businessId(siteURL) },
    blogPost: posts.map((p) => ({
      '@type': 'BlogPosting',
      headline: p.data.title,
      description: p.data.description,
      url: abs(siteURL, `/blog/${p.id}/`),
      datePublished: p.data.pubDate.toISOString(),
      ...(p.data.updatedDate && { dateModified: p.data.updatedDate.toISOString() }),
      ...(images[p.id] && { image: new URL(images[p.id], siteURL).href }),
    })),
  };
}

/** One blog post, for its page. */
export function blogPostingSchema(siteURL: URL, post: CollectionEntry<'blog'>, opts: { imageURL?: string; wordCount?: number } = {}) {
  const url = abs(siteURL, `/blog/${post.id}/`);
  const { title, description, pubDate, updatedDate, author } = post.data;
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': `${url}#article`,
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    url,
    headline: title,
    description,
    ...(opts.imageURL && { image: [new URL(opts.imageURL, siteURL).href] }),
    datePublished: pubDate.toISOString(),
    dateModified: (updatedDate ?? pubDate).toISOString(),
    ...(opts.wordCount && { wordCount: opts.wordCount }),
    inLanguage: 'en-US',
    author: { '@type': 'Organization', name: author, url: abs(siteURL, '/') },
    publisher: { '@id': businessId(siteURL) },
    isPartOf: { '@id': `${abs(siteURL, '/blog/')}#blog` },
  };
}
