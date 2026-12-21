/**
 * /sitemap.xml, built at build time to dist/sitemap.xml:
 *  - the 15 English main pages (canonical URLs from src/data/seo.ts; home is
 *    https://dreamerschurch.com/),
 *  - their 15 Spanish pages (/es, /es/visit, ...),
 *  - every English and Spanish blog post (/blog/<slug>, /es/blog/<slug>).
 * Each entry lists its English/Spanish pair as hreflang alternates.
 * /card and /es/card are left out: /card redirects to the online store and
 * /es/card has no content (same as live).
 */
import type { APIRoute } from 'astro';
import { seo } from '../data/seo';
import { site } from '../data/site';
import { localizePath } from '../i18n';
import { postsInOrder, postPath } from '../lib/blog';

const escapeXml = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;');

const abs = (path: string) => new URL(path, site.url).href;

export const GET: APIRoute = async () => {
  /** [English URL, Spanish URL or undefined] */
  const pairs: [string, string | undefined][] = [];
  for (const [path, p] of Object.entries(seo)) {
    pairs.push([p.canonical, abs(localizePath(path, 'es'))]);
  }
  const esIds = new Set((await postsInOrder('es')).map((p) => p.id));
  for (const post of await postsInOrder('en')) {
    pairs.push([abs(postPath(post.id, 'en')), esIds.has(post.id) ? abs(postPath(post.id, 'es')) : undefined]);
  }

  const entry = (loc: string, en: string, es?: string) => {
    const alt = es
      ? [
          `<xhtml:link rel="alternate" hreflang="en" href="${escapeXml(en)}"/>`,
          `<xhtml:link rel="alternate" hreflang="es" href="${escapeXml(es)}"/>`,
          `<xhtml:link rel="alternate" hreflang="x-default" href="${escapeXml(en)}"/>`,
        ].join('')
      : '';
    return `  <url><loc>${escapeXml(loc)}</loc>${alt}</url>`;
  };
  const lines = pairs.flatMap(([en, es]) => (es ? [entry(en, en, es), entry(es, en, es)] : [entry(en, en)]));

  const body =
    '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n' +
    lines.join('\n') +
    '\n</urlset>\n';
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
