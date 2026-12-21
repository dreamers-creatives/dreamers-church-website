/**
 * /sitemap.xml: the 15 English main pages, using each page's canonical URL
 * from src/data/seo.ts (clean URLs, no trailing slash; home is
 * https://dreamerschurch.com/). Built to dist/sitemap.xml at build time.
 *
 * LATER: add blog posts (getCollection('blog') -> /blog/<id>) and the
 * Spanish /es/... pages when they are built.
 */
import type { APIRoute } from 'astro';
import { seo } from '../data/seo';

const escapeXml = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;');

export const GET: APIRoute = () => {
  const urls = Object.values(seo).map((p) => p.canonical);
  const body =
    '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    urls.map((u) => `  <url><loc>${escapeXml(u)}</loc></url>`).join('\n') +
    '\n</urlset>\n';
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
