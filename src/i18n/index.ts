/**
 * Tiny i18n helpers. Every shared component takes `lang` ('en' default) and
 * calls t(lang) for its copy and localizePath(href, lang) for internal links.
 */
import { en, type Dictionary } from './en';

export const languages = ['en', 'es'] as const;
export type Lang = (typeof languages)[number];
export const defaultLang: Lang = 'en';

// Register es here once src/i18n/es.ts exists:
//   import { es } from './es';
//   const dictionaries: Record<Lang, Dictionary> = { en, es };
const dictionaries: Record<Lang, Dictionary> = { en, es: en };

/** Copy for a language (Spanish falls back to English until es.ts exists). */
export function t(lang: Lang = defaultLang): Dictionary {
  return dictionaries[lang] ?? dictionaries.en;
}

/** True for site-internal paths ("/visit"), false for http(s)/mailto/tel/#. */
export function isInternal(href: string): boolean {
  return href.startsWith('/') && !href.startsWith('//');
}

/** Remove a leading /es from a path: "/es/give" -> "/give", "/es" -> "/". */
export function stripLang(path: string): string {
  if (path === '/es' || path === '/es/') return '/';
  return path.startsWith('/es/') ? path.slice(3) : path;
}

/**
 * Localise an internal path. English paths have no prefix; Spanish paths are
 * prefixed with /es (home is /es). External links are returned unchanged.
 *   localizePath('/give', 'es') -> '/es/give'
 *   localizePath('/', 'es')     -> '/es'
 */
export function localizePath(href: string, lang: Lang = defaultLang): string {
  if (!isInternal(href)) return href;
  const base = stripLang(href);
  if (lang === 'en') return base;
  return base === '/' ? '/es' : `/es${base}`;
}

/** Path of the same page in the other language (used by the EN | ES switcher). */
export function alternatePaths(currentPath: string): Record<Lang, string> {
  const clean = currentPath.replace(/\.html$/, '').replace(/(.)\/$/, '$1') || '/';
  const base = stripLang(clean);
  return { en: localizePath(base, 'en'), es: localizePath(base, 'es') };
}
