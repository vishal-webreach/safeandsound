/** Structured data (JSON-LD) builders for rich results. */
import type { CollectionEntry } from 'astro:content';
import { site } from '../config/site';

export function organizationSchema(siteURL: URL, logoURL: string) {
  const { contact } = site;
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': new URL('/#business', siteURL).href,
    name: site.name,
    alternateName: site.shortName,
    description: site.description,
    url: siteURL.href,
    logo: new URL(logoURL, siteURL).href,
    image: new URL(site.ogImage, siteURL).href,
    telephone: contact.phone,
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
    areaServed: site.areaServed.map((name) => ({ '@type': 'Place', name })),
    openingHours: contact.openingHoursSchema,
    sameAs: site.social.map((s) => s.href),
  };
}

export function websiteSchema(siteURL: URL) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': new URL('/#website', siteURL).href,
    name: site.name,
    url: siteURL.href,
    publisher: { '@id': new URL('/#business', siteURL).href },
  };
}

export function servicesSchema(siteURL: URL, services: CollectionEntry<'services'>[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Charter Bus Services',
    itemListElement: services.map((s, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      item: {
        '@type': 'Service',
        name: s.data.title,
        description: s.data.excerpt,
        serviceType: 'Charter bus rental',
        provider: { '@id': new URL('/#business', siteURL).href },
      },
    })),
  };
}

export function faqSchema(faqs: CollectionEntry<'faqs'>[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.data.question,
      acceptedAnswer: { '@type': 'Answer', text: f.data.answer },
    })),
  };
}
