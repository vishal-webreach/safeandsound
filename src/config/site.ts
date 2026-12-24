/**
 * Central business & SEO configuration.
 * Every component reads from here — update real business details in ONE place.
 *
 * TODO: Replace placeholder values (marked "PLACEHOLDER") with the real business details.
 */

import { withBase } from '../lib/paths';

export interface SocialLink {
  name: 'Facebook' | 'Instagram' | 'X' | 'TikTok' | 'YouTube';
  href: string;
}

export const site = {
  name: 'Safe and Sound Bus Transportation',
  shortName: 'Safe and Sound',
  tagline: 'Travel Safe. Arrive in Style.',
  description:
    'Safe and Sound Bus Transportation offers luxury charter bus, minibus and Sprinter van rentals with professional drivers for corporate events, weddings, airport transfers, sports teams and group tours.',
  locale: 'en_US',
  themeColor: '#050505',
  ogImage: '/og-image.jpg',

  contact: {
    phone: '+1 (555) 010-2030', // PLACEHOLDER
    phoneHref: 'tel:+15550102030', // PLACEHOLDER
    whatsappHref: 'https://wa.me/15550102030', // PLACEHOLDER
    email: 'info@safeandsoundbus.com', // PLACEHOLDER
    address: {
      street: '123 Main Street', // PLACEHOLDER
      city: 'Newark', // PLACEHOLDER
      region: 'NJ', // PLACEHOLDER
      postalCode: '07102', // PLACEHOLDER
      country: 'US',
    },
    hours: 'Mon – Sun, 24/7 Dispatch', // PLACEHOLDER
    openingHoursSchema: ['Mo-Su 00:00-23:59'], // PLACEHOLDER
  },

  areaServed: ['New York', 'New Jersey', 'Pennsylvania', 'Washington D.C.', 'Massachusetts', 'Maryland'],

  social: [
    { name: 'Facebook', href: 'https://facebook.com/' },
    { name: 'Instagram', href: 'https://instagram.com/' },
    { name: 'X', href: 'https://x.com/' },
    { name: 'TikTok', href: 'https://tiktok.com/' },
  ] satisfies SocialLink[],

  /** Headline numbers for the stats band. PLACEHOLDER — use real, verifiable figures. */
  stats: [
    { value: 15, suffix: '+', label: 'Years on the Road', icon: 'calendar' },
    { value: 5000, suffix: '+', label: 'Happy Passengers', icon: 'users' },
    { value: 40, suffix: '+', label: 'Luxury Vehicles', icon: 'bus' },
    { value: 100, suffix: '+', label: 'Locations Served', icon: 'pin' },
  ],
} as const;

export const formatAddress = () => {
  const a = site.contact.address;
  return `${a.street}, ${a.city}, ${a.region} ${a.postalCode}`;
};

/** Primary navigation. Dropdown children are filled from content collections at build time. */
export type NavKey = 'services' | 'fleet' | 'locations';
export interface NavItem {
  label: string;
  href: string;
  dropdown?: NavKey;
}

export const nav: NavItem[] = ([
  { label: 'Home', href: '/' },
  { label: 'About', href: '/#about' },
  { label: 'Services', href: '/#services', dropdown: 'services' },
  { label: 'Fleet', href: '/#fleet', dropdown: 'fleet' },
  { label: 'Locations', href: '/#locations', dropdown: 'locations' },
  { label: 'Blog', href: '/blog/' }, // separate blog page (to be built)
  { label: 'Contact', href: '/#quote' }, // TODO: change to '/contact/' once the contact page exists
] satisfies NavItem[]).map((item) => ({ ...item, href: withBase(item.href) }));
