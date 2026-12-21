/**
 * Tiny i18n helpers. Every shared component takes `lang` ('en' default) and
 * calls t(lang) for its copy and localizePath(href, lang) for internal links.
 */
import { en, type Dictionary } from './en';
import { es } from './es';

export const languages = ['en', 'es'] as const;
export type Lang = (typeof languages)[number];
export const defaultLang: Lang = 'en';

const dictionaries: Record<Lang, Dictionary> = { en, es };

/** Shared-component copy for a language. */
export function t(lang: Lang = defaultLang): Dictionary {
  return dictionaries[lang] ?? dictionaries.en;
}

/** True for site-internal paths ("/visit"), false for http(s)/mailto/tel/#. */
export function isInternal(href: string): boolean {
  return href.startsWith('/') && !href.startsWith('//');
}

/**
 * Clean a page path from Astro.url.pathname. With build.format 'file' the
 * home pages come through as "/index" and "/es/index" (and pages may end in
 * ".html" or "/"), so: "/index" -> "/", "/es/index" -> "/es",
 * "/beliefs.html" -> "/beliefs", "/beliefs/" -> "/beliefs".
 */
export function normalizePath(path: string): string {
  const p = path.replace(/\.html$/, '').replace(/(.)\/$/, '$1') || '/';
  if (p === '/index') return '/';
  if (p.endsWith('/index')) return p.slice(0, -'/index'.length) || '/';
  return p;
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
 *   localizePath('/files/x.pdf', 'es') -> '/files/x.pdf' (static files stay)
 */
export function localizePath(href: string, lang: Lang = defaultLang): string {
  if (!isInternal(href)) return href;
  // Static files (PDFs, MP3s, images, video) have no /es copy: never prefix them.
  if (/^\/(files|og|video|fonts|_astro)\//.test(href) || /\.[a-z0-9]{2,5}([?#].*)?$/i.test(href)) return href;
  const base = stripLang(normalizePath(href));
  if (lang === 'en') return base;
  return base === '/' ? '/es' : `/es${base}`;
}

/** Path of the same page in the other language (used by the EN | ES switcher). */
export function alternatePaths(currentPath: string): Record<Lang, string> {
  const base = stripLang(normalizePath(currentPath));
  return { en: localizePath(base, 'en'), es: localizePath(base, 'es') };
}
