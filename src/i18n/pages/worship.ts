/**
 * Copy for /worship and /es/worship
 * (src/components/pages/worship/WorshipPage.astro).
 * English is the live wording exactly; Spanish is a translation of it.
 * Song titles (Enthroned, YES AMEN, MIRACLES HAPPEN) stay as they are in
 * both languages.
 */
import type { Lang } from '../index';
import type { Widen } from '../en';

const en = {
  heroA: "DREAMER'S",
  heroB: 'WORSHIP',
  heroAlt: "Dreamer's Worship band: a drummer on stage and singers leading the congregation",
  /** tag line: white tagA + orange tagB */
  tagA: 'MUSIC SINGLE ',
  tagB: 'AVAILABLE NOW',
  /** "Play video: Enthroned", "Play video: YES AMEN (1 of 3)" */
  play: 'Play video: ',
  of: 'of',
  resAlt: 'Printed chord charts for Enthroned',
  resTitle: 'Free Church Resources',
  links: {
    spotify: 'Spotify',
    apple: 'Apple Music',
    download: 'Free Download',
    chordChart: 'Chord Chart',
    tracks: 'Tracks',
    ableton: 'Ableton Session',
  },
  songsTitle: "More Songs From Dreamer's Church Worship",
  yesAmenSubtitle: ' | A Declaration of Faith over fear',
  /** after a bold "YES AMEN" */
  yesAmenBody:
    ' was written and recorded in Dreamer’s Church studio the week of the global pandemic. It\'s a song for believers worldwide to declare as an anthem of faith overcoming fear. This is a song for right now and we’re giving it away for free! We pray it lifts your faith and puts your eyes on Jesus!',
  miraclesSubtitle: ' | A Song of Hope & Healing',
  /** shown in bold */
  miraclesBody: 'Recorded live at Dreamer’s Church in Austin Texas. Download on all digital platforms.',
} as const;

const es: Widen<typeof en> = {
  heroA: 'ADORACIÓN',
  heroB: "DREAMER'S",
  heroAlt: "Equipo de adoración de Dreamer's Church: un baterista en el escenario y cantantes guiando a la congregación",
  tagA: 'SENCILLO ',
  tagB: 'YA DISPONIBLE',
  play: 'Reproducir video: ',
  of: 'de',
  resAlt: 'Hojas de acordes impresas de Enthroned',
  resTitle: 'Recursos gratuitos para iglesias',
  links: {
    spotify: 'Spotify',
    apple: 'Apple Music',
    download: 'Descarga gratuita',
    chordChart: 'Hoja de acordes',
    tracks: 'Pistas',
    ableton: 'Sesión de Ableton',
  },
  songsTitle: "Más canciones de la adoración de Dreamer's Church",
  yesAmenSubtitle: ' | Una declaración de fe por encima del temor',
  yesAmenBody:
    ' fue escrita y grabada en el estudio de Dreamer’s Church la misma semana en que comenzó la pandemia mundial. Es una canción para que creyentes de todo el mundo la declaren como un himno de la fe que vence al temor. Es una canción para este momento, ¡y la estamos regalando! ¡Oramos que levante tu fe y ponga tus ojos en Jesús!',
  miraclesSubtitle: ' | Una canción de esperanza y sanidad',
  miraclesBody: 'Grabada en vivo en Dreamer’s Church en Austin, Texas. Descárgala en todas las plataformas digitales.',
};

export const worshipCopy: Record<Lang, Widen<typeof en>> = { en, es };
