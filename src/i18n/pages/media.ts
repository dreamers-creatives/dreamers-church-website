/**
 * Copy for /media and /es/media
 * (src/components/pages/media/MediaPage.astro).
 * English is the live wording exactly; Spanish is a translation of it.
 * The YouTube playlist and the Subsplash library are the same (English)
 * embeds in both languages.
 */
import type { Lang } from '../index';
import type { Widen } from '../en';

const en = {
  heroTitle: ['WATCH', 'AND', 'SHARE'],
  latestTitle: 'LATEST MESSAGE',
  latestIframeTitle: "Latest message: Dreamer's Church sermons on YouTube",
} as const;

const es: Widen<typeof en> = {
  heroTitle: ['MIRA', 'Y', 'COMPARTE'],
  latestTitle: 'ÚLTIMO MENSAJE',
  latestIframeTitle: "Último mensaje: prédicas de Dreamer's Church en YouTube",
};

export const mediaCopy: Record<Lang, Widen<typeof en>> = { en, es };
