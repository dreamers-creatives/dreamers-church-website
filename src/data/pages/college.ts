/**
 * /college settings that are likely to change.
 *
 * REQUEST INFO PACKET form (PLACEHOLDER — waiting on the pastor's decision).
 * On the live Framer site this form posts to Framer's own form service, which
 * we cannot keep. Until a replacement is chosen (most likely a Church Center
 * form), the rebuilt form looks the same but sends NOTHING: on submit it shows
 * an inline "not connected yet" notice with Email / Call buttons (the email
 * button pre-fills a message with what the visitor typed, so nothing is lost)
 * and the Populi link the live button also opens.
 *
 * To connect it later: paste the new form's URL into `url`. The REQUEST INFO
 * PACKET button then opens that URL in a new tab instead of showing the notice.
 */
export const infoPacketForm: {
  /** Replacement form URL (e.g. a Church Center form). Empty = placeholder notice. */
  url: string;
} = {
  url: '', // TODO(college form): waiting on the pastor's decision (likely a Church Center form)
};

/**
 * The live "REQUEST INFO PACKET" submit button wraps a link to this Populi
 * online application (opens in a new tab). Kept as captured.
 */
export const populiInfoPacketHref =
  'https://dreamers.populiweb.com/router/admissions/onlineapplications/index?application_form=2';

/** "Sign Up for Our Preview Day" on the Preview Day photo (Populi inquiry form). */
export const populiPreviewDayHref =
  'https://dreamers.populiweb.com/router/admissions/onlineinquiries/respond/1/be1aa670551ef7f7b08f9173b03d5261';

/** YouTube videos on the page (exact embed URLs from the live page). */
export const collegeVideos = {
  takeAGapYear:
    'https://www.youtube.com/embed/YXEv7ZSk6Hs?v=YXEv7ZSk6Hs&list=PLFzwoqqIX3fn-XNiG4I19NH7hiP62nT2z&index=9&iv_load_policy=3&rel=0&modestbranding=1&playsinline=1&autoplay=0',
  testimonies:
    'https://www.youtube.com/embed/272OcccA2dU?iv_load_policy=3&rel=0&modestbranding=1&playsinline=1&autoplay=0',
} as const;

/** College PDFs, originally on SnapPages (self-hosted copies in public/files/). */
export const collegeFileUrls = {
  aboutOurCity: 'https://storage1.snappages.site/GM2QDM/assets/files/Life-In-Austin.pdf',
  faqs: 'https://storage1.snappages.site/GM2QDM/assets/files/FAQS.pdf',
  handbook: 'https://storage1.snappages.site/GM2QDM/assets/files/DBC-Handbook-Fall-2026.pdf',
  fallSchedule: 'https://storage1.snappages.site/GM2QDM/assets/files/DCB-Fall-2026.pdf',
} as const;
