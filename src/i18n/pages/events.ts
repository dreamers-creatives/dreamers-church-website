/**
 * Copy for /events and /es/events
 * (src/components/pages/events/EventsPage.astro).
 * English is the live wording exactly; Spanish is a translation of it.
 * The events themselves (titles, descriptions, buttons) are in
 * src/data/events.ts, with their Spanish wording in each event's `es` block.
 */
import type { Lang } from '../index';
import type { Widen } from '../en';

const en = {
  heroTitle: ['UPCOMING', 'EVENTS'],
  heroAlt: 'Church members singing, praying, and listening to a speaker.',
  /** aria-label of the list section and the tablist */
  listLabel: 'Events',
  tabs: { upcoming: 'Upcoming', past: 'Past' },
  empty: 'No events right now. Check back soon!',
} as const;

const es: Widen<typeof en> = {
  heroTitle: ['PRÓXIMOS', 'EVENTOS'],
  heroAlt: 'Miembros de la iglesia cantando, orando y escuchando a un predicador.',
  listLabel: 'Eventos',
  tabs: { upcoming: 'Próximos', past: 'Pasados' },
  empty: 'No hay eventos por ahora. ¡Vuelve pronto!',
};

export const eventsCopy: Record<Lang, Widen<typeof en>> = { en, es };

/**
 * Bold phrases inside event descriptions, as shown on the live /events page
 * (<strong> in capture/pages/events.html), per language. Each phrase must
 * appear exactly in that language's description in src/data/events.ts.
 */
export const eventBold: Record<Lang, Record<string, string[]>> = {
  en: {
    'daniel-fast-2027-01': ['January 4 to 17', 'one chapter a day'],
    'worship-prophetic-night-2027-01': ['Jerushah Tanner and Patrick Kiteley'],
    'small-groups-sign-up-2027': ['This is your invitation to jump in.', 'There’s a place for you.'],
    'youth-summer-camp-2027': ["Dreamer's Youth Camp 2027 is going to be Amazing!"],
  },
  es: {
    'daniel-fast-2027-01': ['Del 4 al 17 de enero', 'un capítulo al día'],
    'worship-prophetic-night-2027-01': ['Jerushah Tanner y Patrick Kiteley'],
    'small-groups-sign-up-2027': ['Esta es tu invitación a unirte.', 'Hay un lugar para ti.'],
    'youth-summer-camp-2027': ["¡El campamento de jóvenes 2027 de Dreamer's va a estar increíble!"],
  },
};
