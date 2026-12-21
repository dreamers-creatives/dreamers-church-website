/**
 * Copy for /spanish and /es/spanish (src/components/pages/spanish/SpanishPage.astro).
 * The page is already in Spanish in both versions; only the few bits the live
 * /spanish page shows in English (hero labels) change on /es/spanish.
 * English values are the live /spanish wording exactly.
 */
import type { Lang } from '../index';
import type { Widen } from '../en';

const en = {
  sundays: 'SUNDAYS',
  planVisit: 'PLAN YOUR VISIT',
} as const;

const es: Widen<typeof en> = {
  sundays: 'DOMINGOS',
  planVisit: 'PLANIFICA TU VISITA',
};

export const spanishCopy: Record<Lang, Widen<typeof en>> = { en, es };
