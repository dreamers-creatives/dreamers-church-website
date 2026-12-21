/**
 * Layout settings for each of the 15 English main pages, read by BaseLayout
 * from its `page` prop (props passed directly to BaseLayout win).
 *
 * headerTheme: what the hero behind the fixed header looks like.
 *   'dark'  = dark/photo hero (black, navy, video): the logo's translucent
 *             black box blends into the hero, so the logo reads as white.
 *   'light' = light or coloured hero (cream, grey, white, orange): the box
 *             shows as a dark rounded rectangle.
 *   On the live site the header markup is identical on every page (logo in a
 *   rgba(0,0,0,.8) rounded box); the theme is exposed as
 *   <header data-theme="..."> and <body data-header-theme="..."> for any
 *   page-specific tweaks.
 *
 * showContact: the "Have Questions or Need Help?" cream block (dark form card
 *   + two arch photos) above the CTA band. Checked against every page's
 *   capture: present on 10 pages, absent on /, /spanish (has its own Spanish
 *   Typeform section instead), /college (own Framer form), /preview-day,
 *   /privacy-policy. When true the layout renders it directly above the CTA
 *   band (true for 9 pages). /visit has it mid-page, so there it is false
 *   here and the page renders <ContactBlock /> in the right spot.
 *
 * showCta: the black "READY TO / dream / AGAIN?" band. Present on all 15.
 */
export interface PageLayoutConfig {
  headerTheme: 'dark' | 'light';
  showContact: boolean;
  showCta: boolean;
}

export const pages = {
  '/': { headerTheme: 'dark', showContact: false, showCta: true },
  '/beliefs': { headerTheme: 'dark', showContact: true, showCta: true },
  '/give': { headerTheme: 'light', showContact: true, showCta: true },
  '/prayer-and-fasting': { headerTheme: 'light', showContact: true, showCta: true },
  '/worship': { headerTheme: 'dark', showContact: true, showCta: true },
  '/small-groups': { headerTheme: 'dark', showContact: true, showCta: true },
  '/events': { headerTheme: 'light', showContact: true, showCta: true },
  '/spanish': { headerTheme: 'dark', showContact: false, showCta: true },
  '/college': { headerTheme: 'dark', showContact: false, showCta: true },
  '/blog': { headerTheme: 'light', showContact: true, showCta: true },
  '/media': { headerTheme: 'light', showContact: true, showCta: true },
  '/next-steps': { headerTheme: 'dark', showContact: true, showCta: true },
  '/preview-day': { headerTheme: 'light', showContact: false, showCta: true },
  // /visit HAS the contact block, but mid-page (before "VISIT US THIS SUNDAY"
  // and "Service Times"), so the page places <ContactBlock /> itself.
  '/visit': { headerTheme: 'dark', showContact: false, showCta: true },
  '/privacy-policy': { headerTheme: 'light', showContact: false, showCta: true },
} satisfies Record<string, PageLayoutConfig>;

export function getPageConfig(path: string): PageLayoutConfig | undefined {
  return (pages as Record<string, PageLayoutConfig>)[path];
}
