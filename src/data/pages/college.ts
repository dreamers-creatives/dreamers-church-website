/**
 * "REQUEST INFO PACKET" form: the Bible College's VisitorReach Typeform
 * (pastor's decision, 21 Dec 2026), embedded in the card and also opened by
 * the button under it. URL exactly as given by the pastor.
 */
export const infoPacketForm = {
  url: 'https://8k5qf8m313q.typeform.com/to/zn5BWuFU?account_number=VR20&group_id=f48ba3ed-3977-45d3-940d-71f7b7aa646e&typeform-source=www.dreamerschurch.com',
  /** Embed height in px */
  height: 560,
} as const;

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
