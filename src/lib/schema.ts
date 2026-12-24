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
