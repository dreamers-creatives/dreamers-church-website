/**
 * Navigation structure for the header, mobile menu and footer.
 * Labels are i18n keys (src/i18n/en.ts -> nav.* / footer.*); hrefs are the
 * ENGLISH paths. Components run internal hrefs through localizePath() so the
 * same data works for a future /es tree.
 */
import { external, social } from './site';
import type { en } from '../i18n/en';

export type NavKey = keyof typeof en.nav;
export type FooterKey = keyof typeof en.footer;

export interface NavLink {
  key: NavKey;
  href: string;
  /** Opens in a new tab (external sites). */
  external?: boolean;
}

export interface NavGroup {
  key: NavKey;
  /** Dropdown menu items */
  children: NavLink[];
}

export type NavItem = NavLink | NavGroup;

export const isGroup = (item: NavItem): item is NavGroup => 'children' in item;

/** Desktop white pill, left to right. */
export const mainNav: NavItem[] = [
  {
    key: 'churchLife',
    children: [
      { key: 'beliefs', href: '/beliefs' },
      { key: 'give', href: '/give' },
      { key: 'prayerAndFasting', href: '/prayer-and-fasting' },
      { key: 'worship', href: '/worship' },
      { key: 'smallGroups', href: '/small-groups' },
    ],
  },
  { key: 'events', href: '/events' },
  { key: 'spanish', href: '/spanish' },
  { key: 'college', href: '/college' },
  {
    key: 'resources',
    children: [
      { key: 'blog', href: '/blog' },
      { key: 'media', href: '/media' },
      // The live site opens the store in the same tab; we open it in a new one.
      { key: 'onlineStore', href: external.onlineStore, external: true },
    ],
  },
];

/** Orange VISIT pill after the white nav pill. */
export const visitLink: NavLink = { key: 'visit', href: '/visit' };

/** Mobile menu, top to bottom, in the order the live site shows it. */
export const mobileNav: NavLink[] = [
  { key: 'beliefs', href: '/beliefs' },
  { key: 'give', href: '/give' },
  { key: 'prayerAndFasting', href: '/prayer-and-fasting' },
  { key: 'worship', href: '/worship' },
  { key: 'smallGroups', href: '/small-groups' },
  { key: 'events', href: '/events' },
  { key: 'spanishMobile', href: '/spanish' },
  { key: 'college', href: '/college' },
  { key: 'previewDay', href: '/preview-day' },
  { key: 'blog', href: '/blog' },
  { key: 'media', href: '/media' },
  { key: 'onlineStore', href: external.onlineStore, external: true },
  { key: 'visit', href: '/visit' },
];

/** Footer "LINKS" column. */
export const footerLinks: { key: FooterKey; href: string; external?: boolean }[] = [
  { key: 'blog', href: '/blog' },
  { key: 'youtubeLive', href: social.youtubeLive, external: true },
  { key: 'beliefs', href: '/beliefs' },
  { key: 'privacyPolicy', href: '/privacy-policy' },
  { key: 'churchNearMe', href: '/visit' },
];
