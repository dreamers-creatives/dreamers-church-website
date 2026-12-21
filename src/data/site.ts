/**
 * Church-wide facts used on many pages. Edit here once; every page updates.
 * Values copied from the live site (capture/content/*.json), 21 Dec 2026.
 */

export const site = {
  name: "Dreamer's Church",
  url: 'https://dreamerschurch.com',
  defaultOgImage: '/og/mSlIM9SOBxUbkT4u6RLcNGFlk.webp',
} as const;

export const contact = {
  address: {
    street: '10700 Anderson Mill Rd',
    /** The Google Maps embed on / and /visit uses "#150" (the suite number). */
    suite: '#150',
    city: 'Austin',
    state: 'TX',
    stateLong: 'TEXAS',
    zip: '78750',
  },
  phone: '(512) 537-5871',
  phoneHref: 'tel:+15125375871',
  email: 'admin@dreamers.church',
  emailHref: 'mailto:admin@dreamers.church',
  /** "10700 ANDERSON MILL RD / AUSTIN, TEXAS 78750" link on the home hero. */
  mapsLink:
    "https://google.com/maps/place/Dreamer's+Church+Austin/data=!4m2!3m1!1s0x0:0x2e589dab1c4c17ec?sa=X&ved=1t:2428&ictx=111",
  /** Google Maps iframe used on / and /visit. */
  mapsEmbed:
    'https://maps.google.com/maps?q=Dreamer%27s%20Church%2010700%20Anderson%20Mill%20Rd%20%23150%2C%20Austin%2C%20TX%2078750&z=15&output=embed',
} as const;

/**
 * Service times. `footer` is the exact footer wording; page sections that
 * phrase it differently (home "Service Times" card, hero "SUNDAYS 9:30 AM &
 * 11:30 AM") should still read the times from here.
 */
export const serviceTimes = {
  sundayTimes: '9:30 & 11:30 AM',
  sundayTimesLong: '9:30 AM & 11:30 AM',
  spanishTranslation: '11:30 AM',
  churchPrayer: '8:45 AM',
  youthMinistry: '6:30-8:30 PM',
  youthMinistryStart: '6:30 PM',
  adultSmallGroups: '7:00 PM',
  adultSmallGroupsRange: '7:00 - 8:30 PM',
} as const;

export const social = {
  facebook: 'https://www.facebook.com/dreamerschurchatx',
  instagram: 'https://www.instagram.com/dreamerschurchatx/',
  /** Footer YouTube icon */
  youtube: 'http://youtube.com/c/dreamerschurch',
  /** Footer "YOUTUBE LIVE" link */
  youtubeLive: 'https://www.youtube.com/@DreamersChurch',
} as const;

export const apps = {
  appStore: 'https://apps.apple.com/us/app/dreamers-church/id1436992057',
  googlePlay:
    'https://play.google.com/store/apps/details?id=com.customchurchapps.appxre2vqui&referrer=utm_source%3Dsubsplash%26utm_content%3DeyJoYW5kbGVyIjoiYXBwIiwiYXBwa2V5IjoiR00yUURNIn0=',
  amazon: 'https://www.amazon.com/dp/B083RGFP3D',
} as const;

export const external = {
  onlineStore: 'https://dreamerschurch.printful.me/',
  bibleCollege: 'https://www.dreamersbiblecollege.com/',
  /** VisitorReach "invite a friend" page used by event buttons */
  inviteFriend: 'https://vreach.co/aboutdreamerschurch',
  /** Square payment link that /card redirects to (see vercel.json) */
  card: 'https://square.link/u/ShAmq6Cd',
} as const;

/** Home hero background video (self-hosted copy of the Framer MP4). */
export const heroVideo = {
  src: '/video/hero.mp4',
  poster: '/video/hero-poster.webp',
} as const;

/**
 * "Have Questions or Need Help?" contact form = the pastor's Church Center
 * form "Send us a message". Church Center emails submissions to
 * poncho@dreamers.church. Church Center form URLs look like
 *   https://<subdomain>.churchcenter.com/people/forms/<id>
 *
 *   url empty           -> placeholder card: "Form coming soon" notice with
 *                          Email us / Call us buttons
 *   mode: 'link'        -> big orange "Send us a message" button that opens
 *                          the form in a new tab
 *   mode: 'iframe'      -> embeds the form in the card (`height` px tall,
 *                          like the old 700px Typeform)
 *
 * 'link' is used because Church Center's embedded layout does not fit a
 * phone-width card: in a frame narrower than ~480px its form is ~85px wider
 * than the frame and gets cut off on both sides (checked 21 Dec 2026). Framing
 * itself is allowed (no X-Frame-Options / frame-ancestors) and it looks fine
 * on desktop at ~840px tall, so 'iframe' is an option if phones are handled.
 *
 * For reference, the live Framer site currently embeds this VisitorReach
 * Typeform (form C2sqLQIX) on ~15 pages:
 *   https://form.typeform.com/to/C2sqLQIX?account_number=VR01&typeform-embed=embed-widget&typeform-source=dreamerschurch.com
 * Do not re-enable it without Poncho's approval.
 */
export const contactForm: {
  mode: 'link' | 'iframe';
  /** Church Center form URL. Empty = placeholder card. */
  url: string;
  /** iframe height in px when mode is 'iframe'. */
  height: number;
} = {
  mode: 'link',
  url: 'https://dreamerschurch.churchcenter.com/people/forms/1394097', // submissions go to poncho@dreamers.church
  height: 700,
};

/**
 * Black "READY TO / dream / AGAIN?" band above the footer.
 * Same as live: PLAN YOUR VISIT links to "/" (the home page). That is probably
 * a Framer mistake and should likely be '/visit'; waiting on the pastor.
 */
export const ctaBand = {
  buttonHref: '/', // probably should be '/visit' (see note above)
} as const;
