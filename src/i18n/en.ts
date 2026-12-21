/**
 * English copy for SHARED components (header, menus, CTA band, contact block,
 * blog post template, footer). Page-specific copy lives in the page files.
 *
 * Spanish: create src/i18n/es.ts exporting `const es: Dictionary = {...}` with
 * the same keys, then register it in src/i18n/index.ts. The live site's
 * Spanish labels are IGLESIA, EVENTOS, ESPAÑOL, COLEGIO, RECURSOS, VISITA
 * (see capture/content/es/*.interactions.json).
 */
export const en = {
  a11y: {
    skipToContent: 'Skip to content',
    mainNav: 'Main',
    mobileNav: 'Menu',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    language: 'Language',
    switchToEnglish: 'Switch to English',
    switchToSpanish: 'Cambiar a español',
    homeLink: "Dreamer's Church home",
    opensNewTab: '(opens in a new tab)',
    /** Generic close button (dialogs, pop-ups) */
    close: 'Close',
    /** Pause/play button on the looping hero background video */
    pauseVideo: 'Pause background video',
    playVideo: 'Play background video',
  },
  nav: {
    churchLife: 'CHURCH LIFE',
    beliefs: 'BELIEFS',
    give: 'GIVE',
    prayerAndFasting: 'PRAYER AND FASTING',
    worship: 'WORSHIP',
    smallGroups: 'SMALL GROUPS',
    events: 'EVENTS',
    spanish: 'SPANISH',
    /** The mobile menu says ESPAÑOL for the same /spanish page. */
    spanishMobile: 'ESPAÑOL',
    college: 'COLLEGE',
    previewDay: 'PREVIEW DAY',
    resources: 'RESOURCES',
    blog: 'BLOG',
    media: 'MEDIA',
    onlineStore: 'ONLINE STORE',
    visit: 'VISIT',
  },
  lang: {
    en: 'EN',
    es: 'ES',
  },
  cta: {
    line1: 'READY TO',
    line2: 'dream',
    line3: 'again?',
    /** Body is split so "Dreamer’s Church" can be bold. */
    bodyBefore: 'No matter where you are on your journey, there’s a place for you at ',
    bodyStrong: 'Dreamer’s Church',
    bodyAfter: '. Join us this weekend, and if you’d like prayer or someone to talk with, our team is here for you.',
    button: 'PLAN YOUR VISIT',
  },
  contact: {
    heading: 'Have Questions or Need Help?',
    intro: "We'd love to hear from you. Fill out the form below to get started.",
    cardTitle: 'Send us a message',
    cardBody: 'We’d love to hear from you! Send us a message and one of our pastors will get back.',
    placeholderBadge: 'Form coming soon',
    placeholderBody:
      'Our new contact form is on its way. Until then, email or call us and one of our pastors will get back to you.',
    emailUs: 'Email us',
    callUs: 'Call us',
    iframeTitle: 'Send us a message',
    openFormButton: 'Send us a message',
  },
  blog: {
    /** "Related Articles" heading under each post (two lines, as live) */
    relatedLine1: 'Related',
    relatedLine2: 'Articles',
    /** Locale for post dates ("May 15, 2026") */
    dateLocale: 'en-US',
    /** Category pill labels (keys = `category` in the post front matter) */
    categories: {
      'Church Life': 'Church Life',
      'Sermon Series': 'Sermon Series',
      Beliefs: 'Beliefs',
      'Next Steps': 'Next Steps',
    },
  },
  footer: {
    location: 'Location:',
    serviceTimes: 'Service times:',
    sundays: 'SUNDAYS:',
    spanishTranslation: 'Spanish Translation:',
    allChurchPrayer: 'All Church Prayer:',
    wednesdayNight: 'WEDNESDAY NIGHT',
    youthMinistry: 'Youth Ministry:',
    adultSmallGroups: 'Adult Small Groups:',
    links: 'LINKS',
    blog: 'BLOG',
    youtubeLive: 'YOUTUBE LIVE',
    beliefs: 'BELIEFS',
    privacyPolicy: 'PRIVACY POLICY',
    churchNearMe: 'CHURCH NEAR ME',
    copyright: "Copyright | Dreamer's Church | All Rights Reserved",
    facebook: 'Facebook',
    instagram: 'Instagram',
    youtube: 'YouTube',
  },
} as const;

type Widen<T> = { [K in keyof T]: T[K] extends string ? string : Widen<T[K]> };
/** Shape every language dictionary must have. */
export type Dictionary = Widen<typeof en>;
